/**
 * Small WebGL2 fluid simulation.
 * Shaders adapted from WebGL-Fluid-Simulation, Copyright (c) 2017 Pavel Dobryakov.
 *
 * MIT License: Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including without
 * limitation the rights to use, copy, modify, merge, publish, distribute,
 * sublicense, and/or sell copies of the Software, and to permit persons to whom
 * the Software is furnished to do so, subject to the following conditions: The
 * above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS
 * IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
 * LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE
 * AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
 * CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
 * SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

const CONFIG = {
  simResolution: 128,
  dyeResolution: 1024,
  dyeFade: 1, // higher clears the colour sooner
  velocityFade: 3,
  pressure: 0.1,
  pressureIterations: 20,
  curl: 3,
  radius: 0.002,
  force: 6000,
  colorsPerSecond: 10,
};

const VERTEX = `
precision highp float;
attribute vec2 aPosition;
varying vec2 vUv, vL, vR, vT, vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const HEAD = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv, vL, vR, vT, vB;
`;

const SHADERS = {
  scale: `uniform sampler2D uTexture; uniform float value;
void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`,

  splat: `uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
void main () {
  vec2 p = vUv - point;
  p.x *= aspect;
  gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + exp(-dot(p, p) / radius) * color, 1.0);
}`,

  advect: `uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 simTexel; uniform float dt; uniform float fade;
void main () {
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * simTexel;
  gl_FragColor = texture2D(uSource, coord) / (1.0 + fade * dt);
}`,

  divergence: `uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,

  curl: `uniform sampler2D uVelocity;
void main () {
  float v = texture2D(uVelocity, vR).y - texture2D(uVelocity, vL).y
          - texture2D(uVelocity, vT).x + texture2D(uVelocity, vB).x;
  gl_FragColor = vec4(0.5 * v, 0.0, 0.0, 1.0);
}`,

  vorticity: `uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main () {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * texture2D(uCurl, vUv).x;
  force.y *= -1.0;
  vec2 velocity = texture2D(uVelocity, vUv).xy + force * dt;
  gl_FragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,

  pressure: `uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main () {
  float sum = texture2D(uPressure, vL).x + texture2D(uPressure, vR).x
            + texture2D(uPressure, vB).x + texture2D(uPressure, vT).x;
  gl_FragColor = vec4((sum - texture2D(uDivergence, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`,

  gradient: `uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  gl_FragColor = vec4(texture2D(uVelocity, vUv).xy - vec2(R - L, T - B), 0.0, 1.0);
}`,

  display: `uniform sampler2D uTexture; uniform vec2 texelSize;
void main () {
  vec3 c = texture2D(uTexture, vUv).rgb;
  float dx = length(texture2D(uTexture, vR).rgb) - length(texture2D(uTexture, vL).rgb);
  float dy = length(texture2D(uTexture, vT).rgb) - length(texture2D(uTexture, vB).rgb);
  vec3 n = normalize(vec3(dx, dy, length(texelSize)));
  c = min(c * clamp(n.z + 0.7, 0.7, 1.0), 1.0);
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`,
};

/** A random, fully saturated colour. */
function randomColor(strength) {
  const hue = Math.random() * 6;
  const channel = (offset) => {
    const k = (offset + hue) % 6;
    return strength * (1 - Math.max(0, Math.min(k, 4 - k, 1)));
  };
  return [channel(5), channel(3), channel(1)];
}

/** Returns the simulation controls, or null when the browser cannot run it. */
export function createFluid(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
  });
  if (!gl) return null;
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) {
    return null;
  }

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };

  const vertexShader = compile(gl.VERTEX_SHADER, VERTEX);
  const programs = {};
  for (const [name, source] of Object.entries(SHADERS)) {
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HEAD + source));
    gl.bindAttribLocation(program, 0, 'aPosition');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i += 1) {
      const uniform = gl.getActiveUniform(program, i);
      uniforms[uniform.name] = gl.getUniformLocation(program, uniform.name);
    }
    programs[name] = { program, uniforms };
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  const createTarget = ([width, height], filter) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const buffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, buffer, width, height };
  };

  const createPair = (size, filter) => ({
    read: createTarget(size, filter),
    write: createTarget(size, filter),
    swap() {
      [this.read, this.write] = [this.write, this.read];
    },
  });

  let targets = null;

  const allTargets = () => {
    if (!targets) return [];
    const { dye, velocity, pressure, divergence, curl } = targets;
    return [
      dye.read, dye.write, velocity.read, velocity.write,
      pressure.read, pressure.write, divergence, curl,
    ];
  };

  /** Runs one shader into `target`, or onto the canvas when it is null. */
  const run = (name, target, texel, values) => {
    const { program, uniforms } = programs[name];
    gl.useProgram(program);
    let unit = 0;
    for (const [key, value] of Object.entries({ texelSize: texel, ...values })) {
      const location = uniforms[key];
      if (location) {
        if (typeof value === 'number') gl.uniform1f(location, value);
        else if (value.length === 2) gl.uniform2fv(location, value);
        else if (value.length === 3) gl.uniform3fv(location, value);
        else {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, value.texture);
          gl.uniform1i(location, unit);
          unit += 1;
        }
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.buffer : null);
    gl.viewport(0, 0, target ? target.width : canvas.width, target ? target.height : canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const aspect = () => canvas.width / canvas.height;

  const splat = (x, y, vx, vy, color) => {
    const { dye, velocity } = targets;
    const shared = {
      aspect: aspect(),
      point: [x, y],
      radius: CONFIG.radius * Math.max(1, aspect()),
    };
    run('splat', velocity.write, [0, 0], { ...shared, uTarget: velocity.read, color: [vx, vy, 0] });
    velocity.swap();
    run('splat', dye.write, [0, 0], { ...shared, uTarget: dye.read, color });
    dye.swap();
  };

  let color = randomColor(0.15);
  let colorAge = 0;

  const fluid = {
    resize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (targets && canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      allTargets().forEach((target) => {
        gl.deleteTexture(target.texture);
        gl.deleteFramebuffer(target.buffer);
      });
      const size = (short) => {
        const long = Math.round(short * Math.max(aspect(), 1 / aspect()));
        return width > height ? [long, short] : [short, long];
      };
      // The dye never needs more detail than the screen has
      const dyeSize = size(Math.min(CONFIG.dyeResolution, Math.min(width, height)));
      const simSize = size(CONFIG.simResolution);
      targets = {
        dye: createPair(dyeSize, gl.LINEAR),
        velocity: createPair(simSize, gl.LINEAR),
        pressure: createPair(simSize, gl.NEAREST),
        divergence: createTarget(simSize, gl.NEAREST),
        curl: createTarget(simSize, gl.NEAREST),
      };
    },

    stir(x, y, dx, dy, dt) {
      colorAge += dt * CONFIG.colorsPerSecond;
      if (colorAge >= 1) {
        colorAge = 0;
        color = randomColor(0.15);
      }
      const ratio = aspect();
      splat(
        x,
        y,
        dx * Math.min(1, ratio) * CONFIG.force,
        (dy / Math.max(1, ratio)) * CONFIG.force,
        color
      );
    },

    burst(x, y) {
      splat(x, y, 10 * (Math.random() - 0.5), 30 * (Math.random() - 0.5), randomColor(1));
    },

    step(dt) {
      const { dye, velocity, pressure, divergence, curl } = targets;
      const texel = [1 / velocity.read.width, 1 / velocity.read.height];

      run('curl', curl, texel, { uVelocity: velocity.read });
      run('vorticity', velocity.write, texel, {
        uVelocity: velocity.read,
        uCurl: curl,
        curl: CONFIG.curl,
        dt,
      });
      velocity.swap();
      run('divergence', divergence, texel, { uVelocity: velocity.read });
      run('scale', pressure.write, texel, { uTexture: pressure.read, value: CONFIG.pressure });
      pressure.swap();
      for (let i = 0; i < CONFIG.pressureIterations; i += 1) {
        run('pressure', pressure.write, texel, {
          uPressure: pressure.read,
          uDivergence: divergence,
        });
        pressure.swap();
      }
      run('gradient', velocity.write, texel, {
        uPressure: pressure.read,
        uVelocity: velocity.read,
      });
      velocity.swap();
      run('advect', velocity.write, texel, {
        uVelocity: velocity.read,
        uSource: velocity.read,
        simTexel: texel,
        dt,
        fade: CONFIG.velocityFade,
      });
      velocity.swap();
      run('advect', dye.write, texel, {
        uVelocity: velocity.read,
        uSource: dye.read,
        simTexel: texel,
        dt,
        fade: CONFIG.dyeFade,
      });
      dye.swap();
      run('display', null, [1 / canvas.width, 1 / canvas.height], { uTexture: dye.read });
    },

    clear() {
      gl.clearColor(0, 0, 0, 0);
      [...allTargets().map((target) => target.buffer), null].forEach((buffer) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
        gl.clear(gl.COLOR_BUFFER_BIT);
      });
    },
  };

  return fluid;
}
