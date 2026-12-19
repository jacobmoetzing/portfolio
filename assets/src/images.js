// Background images, resized and converted to WebP by vite-imagetools.
// Each import is the URL of the optimized file.
import imgAbout1 from '../img/html css basics .jpg?w=1000&format=webp';
import imgAbout2 from '../img/simple web design  honey ecom.jpg?w=1000&format=webp';
import imgAbout3 from '../img/gallery website .jpg?w=1000&format=webp';
import imgAbout4 from '../img/api.jpg?w=1000&format=webp';
import imgAbout5 from '../img/discord bot.jpg?w=1000&format=webp';
import imgAbout6 from '../img/backend dev.jpg?w=1000&format=webp';
import imgAbout7 from '../img/2d game .jpg?w=1000&format=webp';
import imgAbout8 from '../img/smart home ifttt.jpg?w=1000&format=webp';
import imgSkillSet from '../img/skill-set.jpg?w=1000&format=webp';
import imgEducation from '../img/education.jpg?w=1000&format=webp';
import imgLanguages from '../img/languages.jpg?w=1000&format=webp';
import imgSoftSkills from '../img/soft-skills.jpg?w=1000&format=webp';
import imgTechSkills from '../img/technical-skills.jpg?w=1000&format=webp';
import imgInterests from '../img/interests.jpg?w=1000&format=webp';

const images = {
  '--img-about1': imgAbout1,
  '--img-about2': imgAbout2,
  '--img-about3': imgAbout3,
  '--img-about4': imgAbout4,
  '--img-about5': imgAbout5,
  '--img-about6': imgAbout6,
  '--img-about7': imgAbout7,
  '--img-about8': imgAbout8,
  '--img-skill-set': imgSkillSet,
  '--img-education': imgEducation,
  '--img-languages': imgLanguages,
  '--img-soft-skills': imgSoftSkills,
  '--img-tech-skills': imgTechSkills,
  '--img-interests': imgInterests,
};

// The SCSS and portfolio.js use these as CSS custom properties
export function setOptimizedImages() {
  for (const [name, url] of Object.entries(images)) {
    document.documentElement.style.setProperty(name, `url("${url}")`);
  }
}
