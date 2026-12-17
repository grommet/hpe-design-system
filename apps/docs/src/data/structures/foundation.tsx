// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Box, Text, Image } from 'grommet';

export const foundation = [
  {
    name: 'Accessibility',
    category: 'Philosophy',
    cardOrder: 3,
    description: `Central to the HPE Design System, accessibility is 
    incorporated into all Design System facets, ensuring HPE applications 
    are usable by as many people as possible.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-accessibility.svg',
          dark: '/foundationImages/foundation-preview-accessibility-invert.svg',
        },
        alt: 'HPE Accessibility Preview',
      },
    },
    seoDescription: `Accessibility is central to the HPE Design System and 
    ensures that HPE applications are usable by as many people as possible.`,
    sections: [
      'Accessibility in Design',
      'Accessibility in Development',
      'Designer and Software Developer Guides',
      'Accessibile Product Design Videos',
      'Government Standards and Regulations',
    ],
    tags: [
      'accessibility',
      'accessibility resources',
      'product accessibility',
      'accessible design',
      'accessible products',
      'WCAG',
      'WAVE',
      'Web Accessibility Evaluation Tool',
      'plugins',
      'color contrast',
      'accessibility tools',
      'ANDI',
      'colorblind',
      'testing tools',
    ],
  },
  {
    name: 'Accessibility transcript file',
    description: 'Transcription for accessibility at HPE with Bill Tipton',
    searchable: false,
  },
  {
    name: 'Our brand',
    category: 'HPE Brand',
    cardOrder: 1,
    description: `The Element is about focus. It creates momentum and 
    energy. It is a building block. It can move, change, expand, and 
    constrain. It works across many touch points.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-brand.svg',
          dark: '/foundationImages/foundation-preview-brand-invert.svg',
        },
        alt: 'HPE Our Brand Preview',
      },
    },
    seoDescription: `Logos are a powerful expression of our brand and 
    who we are. Learn how to access and apply HPE and Aruba Networks 
    logos in the experiences you create.`,
    sections: ['HPE Logo', 'HPE Element', 'Aruba Logo', 'Aruba Icon'],
    tags: ['logos', 'brand icons'],
  },
  {
    name: 'Distinctive brand assets',
    category: 'HPE Brand',
    cardOrder: 2,
    description: `Our distinctive brand assets are comprised of 
    the top elements that are always used, along with several optional 
    components that can be added.`,
    preview: {
      component: () => (
        <Box>
          <Image
            src="/images/Abstract.jpg"
            alt="HPE Distinctive Brand Assets Preview"
          />
        </Box>
      ),
    },
    seoDescription: `To be easy to mind and easy to buy as the market leader
    in edge to cloud, we must be consistent and fresh. Our distinctive 
    brand assets are comprised of the top elements that are always used, 
    along with several optional components that can be added. Use "always" 
    assets combined with the "flexible" brand assets to make recipes.`,
    sections: [
      'Always ingredients',
      'HPE GreenLake badge',
      'HPE green',
      'Graphik font',
      'Call to action button',
      'Flexible ingredients',
      'Color and texture styles',
      'Typography styles',
      'Photography, film, and more',
    ],
    tags: [
      'logos',
      'brand assets',
      'distinctive brand assets',
      'brand',
      'brand ingredients',
      'ingredients',
      'always',
      'flexible',
      'textures',
      'gradients',
      'typography',
    ],
  },
  {
    name: 'Developer guidance',
    category: 'Getting started',
    cardOrder: 2,
    description: `Resources for setting up your application
     with the HPE Design System library and HPE theme.`,
    preview: {
      image: {
        src: {
          dark: '/extendImages/extend-preview-developer-guidance-invert.svg',
          light: '/extendImages/extend-preview-developer-guidance.svg',
        },
        alt: 'HPE Developer Guidance Preview',
      },
    },
    seoDescription: `Resources for setting up your application with
     the HPE Design System library and HPE theme.`,
    sections: [
      'Getting started',
      'Preferred environment',
      'ReactJS and Grommet starter resources',
      'Applying the HPE theme',
      "What if our team doesn't use ReactJS?",
    ],
    relatedContent: ['Components', 'Templates'],
    tags: ['react tutorial', 'grommet', 'getting started with grommet'],
  },
  {
    name: 'Designer guidance',
    category: 'Getting started',
    cardOrder: 1,
    description: `Starter files, patterns, interactions, and workflows on
       how to succeed using the design resources from HPE Design
        System and the HPE Brand.`,
    preview: {
      image: {
        src: {
          dark: '/extendImages/extend-preview-designer-guidance-invert.svg',
          light: '/extendImages/extend-preview-designer-guidance.svg',
        },
        alt: 'HPE Designer Guidance Preview',
      },
    },
    seoDescription: `View patterns, interactions, and other best practices for
       how to succeed using resources included with the HPE
       Design System.`,
    sections: [
      'Getting started',
      'Setting up your Figma account',
      'Joining the HPE Design System Figma team',
      'Before you start desiging',
      'HPE Design System Figma Library',
    ],
    relatedContent: ['Components', 'Templates'],
    tags: ['sticker sheet', 'Figma'],
  },
  {
    name: 'Color',
    cardOrder: 1,
    category: 'Color',
    description: `Bringing out the depth and dimension of our identity, 
    the HPE Design System use of color evokes energy and inspiration.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-colors.svg',
          dark: '/foundationImages/foundation-preview-colors-invert.svg',
        },
        alt: 'HPE Color Preview',
      },
    },
    seoDescription: `HPE Design System color palette brings out the 
    depth and dimension of our identity. From sophisticated, neutral 
    hues reflective of technology to vibrant, saturated colors that 
    evoke energy and inspiration.`,
    sections: [
      'Color Palettes',
      'Brand Color',
      'Core Palette',
      'Light Palette',
      'Dark Palette',
      'Green Color Accessibility',
      'Background Colors',
      'Background Palette',
      'Border Colors',
      'Border Palette',
      'Contrast',
      'Text Colors',
      'Text Color Palette',
      'Input Colors',
      'Input Palette',
      'Call to Action Text',
      'Status Colors',
      'Focus Color',
      'Elevation',
      'Graph Colors',
      'Light Mode',
      'Dark Mode',
    ],
    relatedContent: ['Background colors guidance', 'Typography', 'Icons'],
    tags: [
      'theme mode',
      'color contrast',
      'accessible colors',
      'status colors',
      'chart colors',
    ],
  },
  {
    name: 'Human centered',
    cardOrder: 2,
    category: 'Philosophy',
    description: `The starting point of the design system is human 
    centered, generating experiences which are inclusive and vibrant.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-human.svg',
          dark: '/foundationImages/foundation-preview-human-invert.svg',
        },
        alt: 'HPE Human Centered',
      },
    },
    seoDescription: `Unlocking human potential through human centered 
    design. HPE Design System is inclusive, attentive, adaptable, and 
    conversational.`,
    sections: ['Inclusive', 'Attentive', 'Conversational'],
    tags: ['WCAG', 'human centered design'],
  },
  {
    name: 'Icons',
    cardOrder: 3,
    category: 'HPE Brand',
    description: `Icons visually communicate actions, objects, and states —
      creating a consistent, recognizable language across our products.`,
    seoDescription:
      // eslint-disable-next-line max-len
      'Icons visually communicate actions, objects, and states. Learn how to use and develop with HPE icons.',
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-icons.svg',
          dark: '/foundationImages/foundation-preview-icons-invert.svg',
        },
        alt: 'HPE Icon Preview',
      },
    },
    relatedContent: ['Button', 'Header', 'Menu', 'Search'],
    sections: [
      'Developing with HPE Icons',
      'Icon within components',
      'Icon Sizes',
      'Button Icons',
      'Icon Plain Color',
      'Core Icons',
      'Resource Actions',
      'UI Actions',
      'UI Controls',
      'Info and Help',
    ],
    tags: ['icon usage', 'icon accessibility', 'icon examples'],
  },
  {
    name: 'Typography',
    cardOrder: 4,
    category: 'HPE Brand',
    description: `The HPE Graphik font is an integral part of our personality 
    and design. When we're making a statement, our visual language is clear, 
    recognized and understood.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-type.svg',
          dark: '/foundationImages/foundation-preview-type-invert.svg',
        },
        alt: 'HPE Typography Preview',
      },
    },
    seoDescription: `HPE Design System guidance for applying typefaces, 
    font weights, styles, sizing, and more.`,
    sections: [
      'HPE Graphik Styles',
      'Semantic usage of Heading levels',
      'Best practices for Heading',
      'Heading Sizes',
      'Paragraph',
      'Text',
      'Fonts for offline usage',
    ],
    tags: [
      'fonts',
      'font files',
      'HPE font',
      'download fonts',
      'woff',
      'otf',
      'font sizes',
      'headings',
    ],
  },
  {
    name: 'Philosophy and principles',
    category: 'Philosophy',
    cardOrder: 1,
    description: 'What the HPE Design System is and why we\'re creating it.',
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-philosophy.svg',
          dark: '/foundationImages/foundation-preview-philosophy-invert.svg',
        },
        alt: 'HPE Philosophy Preview',
      },
    },
    seoDescription: `Learn about the underlying philosophy guiding the HPE 
    Design System and how generosity and community enable HPE to craft 
    experiences which advance the way people live and work`,
    sections: [
      'Philosophy',
      'Human-centered Design',
      'Common Design Language',
      'Collaboration and Community',
      'Principles',
      'Focus on the experience',
      'Simplify',
      'Be Intuitive',
      'Lead people to success',
    ],
    tags: ['human centered design', 'design principles', 'design philosophy'],
  },
  {
    name: 'Background colors guidance',
    category: 'Color',
    cardOrder: 3,
    description: `Leverage HPE background colors to seamlessly style 
    your layout.`,
    preview: {
      image: {
        src: {
          light: '/templateImages/template-preview-persistent.svg',
          dark: '/templateImages/template-preview-persistent-invert.svg',
        },
        alt: 'HPE Background Colors Preview',
      },
    },
    seoDescription: `Learn about how to leverage HPE background colors to 
    seamlessly style your layout.`,
    sections: [
      'Basic or Layered approach',
      'Basic layout with Cards',
      'Basic layout with supporting content',
      'Examples of Layered Layout',
      'With fixed header',
      'Header scrolls with content',
    ],
    relatedContent: ['Color', 'Typography', 'Icons'],
    tags: [
      'background colors',
      'background',
      'background front',
      'background contrast',
      'background back',
      'background-front',
      'background-contrast',
      'background-back',
    ],
  },
  {
    name: 'Surfaces',
    render: 'Understanding surfaces',
    category: 'Color',
    cardOrder: 4,
    description: `Understand how surface colors  
    group, separate, and emphasize content.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-surfaces.svg',
          dark: '/foundationImages/foundation-preview-surfaces-invert.svg',
        },
        alt: 'HPE Understanding Surfaces Preview',
      },
    },
    seoDescription: `Learn how HPE Design System surfaces work: the page, 
    alternating surface tones, floating layers, and which background design 
    tokens are not surfaces.`,
    sections: [
      'What surfaces are for',
      'Surface design tokens',
      'Nesting tones',
      'What counts as floating',
      'What is not a surface',
      'Fills inside a component',
      'Existing designs',
    ],
    relatedContent: ['Color', 'Color pairing'],
    tags: [
      'surfaces',
      'surface tones',
      'background surface',
      'background.surface.base',
      'background.surface.floating',
      'background.surface.tone.1',
      'background.surface.tone.2',
      'floating',
      'nesting',
      'elevation',
    ],
  },
  {
    name: 'Color pairing',
    category: 'Color',
    cardOrder: 2,
    description: `Pair colors correctly to ensure your design has sufficient 
    contrast ratios and will remain so with color updates.`,
    preview: {
      component: () => (
        <Box
          background="background-neutral-xstrong"
          pad="medium"
          round="medium"
        >
          color.text.onStrong
        </Box>
      ),
    },
    seoDescription: `Learn how to pair colors correctly to ensure your design 
    has sufficient contrast ratios and will remain accessible with color
    updates.`,
    sections: [
      'Color pairing explained',
      'Accessible standard color pairings',
      'Strong background and onStrong colors',
      'Specialty color pairings',
    ],
    relatedContent: ['Color', 'Background colors guidance', 'Accessibility'],
    tags: [
      'color pairing',
      'color contrast',
      'accessibility',
      'standard backgrounds',
      'strong backgrounds',
      'onStrong colors',
      'specialty colors',
      'contrast ratios',
    ],
  },
  {
    name: 'Designing with surfaces',
    category: 'Color',
    cardOrder: 5,
    description: `Deciding whether content needs visual containment, and which
    surface color each part of a page takes.`,
    preview: {
      image: {
        src: {
          light:
            '/foundationImages/foundation-preview-designing-with-surfaces.svg',
          dark:
            '/foundationImages/foundation-preview-designing-with-surfaces-' +
            'invert.svg',
        },
        alt: 'Designing with surfaces preview',
      },
    },
    seoDescription: `Practical guidance for applying surface design tokens:
    choosing between the page, containers, and floating layers, deciding
    whether content needs a container, and alternating surface tones.`,
    sections: [
      'Applying surfaces',
      'Deciding whether to contain',
      'When a container helps',
      'When nesting deeply',
      'Common cases',
      'Tables',
      'Forms',
      'Cards and card sets',
      'Grouping a set',
      'Reusable components',
      'Tabs and containment scope',
      'Applying surfaces by role',
      'Fixed',
      'Compositional',
      'Page examples using surfaces',
      'Data collection and cards',
      'Simple form',
      'Multi-section form',
      'Data collection with assistant',
      'Dashboard',
    ],
    relatedContent: ['Background colors guidance', 'Color', 'Color pairing'],
    tags: [
      'surfaces',
      'surface tones',
      'surface tokens',
      'containers',
      'containment',
      'nesting',
      'cards',
      'floating layers',
      'background',
    ],
  },
  {
    name: 'Voice and tone',
    category: 'HPE Brand',
    cardOrder: 5,
    description: `Deliver clear, consistent experiences to HPE customers by 
    following guidelines for the voice and tone of text-based user interface 
    elements.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-voice-and-tone.svg',
          // eslint-disable-next-line max-len
          dark: '/foundationImages/foundation-preview-voice-and-tone-invert.svg',
        },
        alt: 'HPE Voice and Tone Preview with two speech bubbles',
      },
    },
    seoDescription: `Deliver clear, consistent experiences to HPE customers by 
    following guidelines for the voice and tone of text-based user interface 
    elements.`,
    sections: [
      'Messaging Voice, Tone, and Content',
      'Voice',
      'Tone',
      'Point of View',
      'Guidelines for Constructing Good Messaging',
      'Capitalization',
      'Acronyms & Initialisms',
      'Branding',
      'Maintainability',
      'Language Dos and Donts',
      'Case Study',
      'Quoting',
      'Referring to support',
      'Localization',
      'User Input',
      'Other Common Problems and How To Address Them',
      'Conversational American English',
      'British English',
      'Indian English',
    ],
    relatedContent: [
      'Accessibility',
      'Designer guidance',
      'Developer guidance',
    ],
    tags: [
      'message',
      'voice',
      'tone',
      'sentence case',
      'casing',
      'capitilization',
    ],
  },
  {
    name: 'Date and time',
    category: 'HPE Brand',
    cardOrder: 6,
    description:
      'General guidelines on how to display and format date and time.',
    preview: {
      component: () => (
        <Text size="large">
          {new Date().toLocaleDateString(undefined, {
            hour: 'numeric',
            minute: 'numeric',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      ),
    },
    seoDescription:
      'General guidelines on how to display and format date and time.',
    sections: [],
    tags: [
      'date time formatting',
      'date',
      'time',
      'date format',
      'time format',
      'UTC',
      'ISO8601',
      'locale',
      'timezone',
    ],
  },
  {
    name: 'Tshirt sizing',
    render: 'T-shirt sizing',
    category: 'Layout',
    cardOrder: 1,
    description:
      'Create consistent, composable interfaces with t-shirt sizing.',
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-tshirt-sizing.svg',
          dark: '/foundationImages/foundation-preview-tshirt-sizing-invert.svg',
        },
        alt: 'HPE T-shirt Sizing Preview',
      },
    },
    seoDescription:
      'Create consistent, scalable interfaces with t-shirt sizing.',
    sections: [
      'What is t-shirt sizing',
      'Why do we use t-shirt sizing',
      'The base unit',
      'T-shirt sizing for component dimensions',
      'T-shirt sizing for spacing and other styles',
      'Composability and scaling between t-shirt sizes',
    ],
    relatedContent: [
      'Spacing',
      'Content container sizes',
      'Component sizes',
      'Box',
      'Typography',
      'Grid',
      'DataTable',
    ],
    tags: [
      'sizing',
      't-shirt sizes',
      'box sizes',
      'layout sizes',
      'box sizing',
      'layout sizing',
      'grid sizes',
      'grid sizing',
      'spacing',
      'base spacing',
      'base unit',
      'border size',
      'height',
      'width',
      'dimensions',
    ],
  },
  {
    name: 'Scale system',
    category: 'Layout',
    cardOrder: 2,
    description: `The foundational scale establishing the relationships 
    and proportions used to define the elements composing a UI.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-scalesystem.svg',
          dark: '/foundationImages/foundation-preview-scalesystem-invert.svg',
        },
        alt: 'Boxes of increasing size representing the scale system',
      },
    },
    seoDescription: `The foundational scale establishing the relationships 
    and proportions used to define the elements composing a UI.`,
    sections: ['Principles', 'Foundational scale', 'Composability'],
    tags: [
      'scale system',
      'scale',
      'proportion',
      'consistency',
      'modular scale',
      't-shirt sizes',
      'sizing',
      'dimensions',
      'layout',
      'spacing',
      'base unit',
    ],
    relatedContent: ['Tshirt sizing', 'Spacing', 'Content container sizes'],
  },
  {
    name: 'Spacing',
    category: 'Layout',
    cardOrder: 3,
    description: `T-shirt sizes (a.k.a. design tokens) applied to spacing 
    elements such as padding, margin, and gap.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-spacing.svg',
          dark: '/foundationImages/foundation-preview-spacing-invert.svg',
        },
        alt: 'Boxes with annotation showing spacing between them',
      },
    },
    seoDescription: `T-shirt sizes (a.k.a. design tokens) applied to spacing 
    elements such as padding, margin, and gap.`,
    sections: ['Spacing scale', 'Spacing best practices'],
    tags: ['spacing', 'padding', 'margin', 'gap', 't-shirt sizes'],
    relatedContent: [
      'Tshirt sizing',
      'Scale system',
      'Content container sizes',
    ],
  },
  {
    name: 'Content container sizes',
    category: 'Layout',
    cardOrder: 4,
    description: `T-shirt sizes (a.k.a. design tokens) applied to 
    content containers and page layouts.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-containersizing.svg',
          // eslint-disable-next-line max-len
          dark: '/foundationImages/foundation-preview-containersizing-invert.svg',
        },
        alt: 'Box with height and width annotations',
      },
    },
    seoDescription: `T-shirt sizes (a.k.a. design tokens) applied to 
    content containers and page layouts.`,
    sections: ['Container sizes', 'Border widths', 'Radius sizes'],
    tags: [
      'container sizes',
      'content containers',
      'border widths',
      'radius sizes',
      't-shirt sizes',
      'sizing',
      'dimensions',
      'layout',
    ],
    relatedContent: ['Tshirt sizing', 'Scale system', 'Spacing'],
  },
  {
    name: 'Component sizes',
    category: 'Layout',
    cardOrder: 5,
    description: `T-shirt sizes (a.k.a. design tokens) applied to 
    a wide variety of typography, control, and visualization components.`,
    preview: {
      image: {
        src: {
          light: '/foundationImages/foundation-preview-componentsizing.svg',
          // eslint-disable-next-line max-len
          dark: '/foundationImages/foundation-preview-componentsizing-invert.svg',
        },
        alt: 'Avatars of 3 different sizes displayed in a row.',
      },
    },
    seoDescription: `T-shirt sizes (a.k.a. design tokens) applied to 
    a wide variety of typography, control, and visualization components.`,
    sections: ['Default size'],
    tags: [
      'component sizes',
      't-shirt sizes',
      'sizing',
      'dimensions',
      'layout',
    ],
    relatedContent: [
      'Tshirt sizing',
      'Scale system',
      'Spacing',
      'Content container sizes',
    ],
  },
];
