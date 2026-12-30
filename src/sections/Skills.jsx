import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { CORE_SKILLS, SKILL_CATEGORIES } from '../data/skills';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === selectedCategory);

  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Technical Toolkit"
          subtitle="The languages, frameworks and tools I work with. Hover or tap a logo to learn more."
        />

        <div className="filter-bar" role="group" aria-label="Filter skill categories">
          <button
            type="button"
            className={`filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-pill ${selectedCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>

        <div className="core-skills">
          <h3 id="core-skills-heading">Core strengths</h3>
          <ul className="skill-tags" aria-labelledby="core-skills-heading">
            {CORE_SKILLS.map((skill) => (
              <li key={skill} className="skill-tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
