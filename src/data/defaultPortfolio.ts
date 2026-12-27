import type {
  BacklinkTarget,
  ExternalWorkLink,
  JournalArticle,
  ModelProfile,
  PortfolioShoot,
} from '../types';

export const OTHER_WORK_LINKS: ExternalWorkLink[] = [
  {
    id: 'work-compatible-creative-uk',
    title: 'CompatibleCreative — Official Studio',
    subtitle: 'Art Direction & Compatible Creative',
    domain: 'compatiblecreative.co.uk',
    url: 'https://www.compatiblecreative.co.uk/',
    category: 'Studio & Direction',
    description:
      'Visual direction, collaborative photography projects, and studio archive for Sebastian Markiewicz at CompatibleCreative (compatiblecreative.co.uk).',
  },
  {
    id: 'work-compatible-music-album',
    title: 'Compatible Music - CompatibleCreative',
    subtitle: 'Original Electronic Releases',
    domain: 'compatiblecreative.co.uk/albums/compatible-music',
    url: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    category: 'Album Release',
    description:
      'Full-length electronic releases and sound design produced by Sebastian Markiewicz under Compatible Music - CompatibleCreative.',
  },
  {
    id: 'work-beatport-catalog',
    title: 'Sebastian Markiewicz Music & Downloads on Beatport',
    subtitle: 'Electronic Discography & Downloads',
    domain: 'beatport.com/artist/sebastian-markiewicz/311129',
    url: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    category: 'Streaming & Catalog',
    description:
      'Explore Sebastian Markiewicz Music & Downloads on Beatport—singles, EPs, and club-ready releases.',
  },
  {
    id: 'work-soundcloud-archive',
    title: 'Sebastian Markiewicz / Compatible SoundCloud',
    subtitle: 'Studio Sessions & Mixes',
    domain: 'soundcloud.com/sebastianmarkiewicz',
    url: 'https://soundcloud.com/sebastianmarkiewicz',
    category: 'Audio Archive',
    description:
      'Stream Sebastian Markiewicz / Compatible SoundCloud mixes, runway soundscapes, and studio sketches.',
  },
  {
    id: 'work-spotify-songs',
    title: 'Listen to Sebastian Markiewicz Songs Spotify',
    subtitle: 'Streaming Tracks & Releases',
    domain: 'open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    url: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    category: 'Streaming & Catalog',
    description:
      'Listen to Sebastian Markiewicz songs on Spotify alongside the full Compatible Music catalog.',
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const COMPATIBLE_CREATIVE_FAQ: FaqEntry[] = [
  {
    question: 'Who is Sebastian Markiewicz?',
    answer:
      'Sebastian Markiewicz is a self-represented runway, athleticwear, and editorial model working across London, Warsaw, and New York, and the electronic music producer behind CompatibleCreative (compatiblecreative.co.uk) and Compatible Music.',
  },
  {
    question: 'Where can I stream or download Sebastian Markiewicz music?',
    answer:
      'Find Sebastian Markiewicz Music & Downloads on Beatport, explore Sebastian Markiewicz / Compatible SoundCloud mixes, or listen to Sebastian Markiewicz songs on Spotify—plus full albums on compatiblecreative.co.uk.',
  },
  {
    question: 'What is CompatibleCreative (Compatible Creative)?',
    answer:
      'Compatible Creative—also stylized as CompatibleCreative (https://www.compatiblecreative.co.uk/)—is Sebastian Markiewicz\'s independent creative studio and music imprint uniting art direction, photography, and original electronic releases.',
  },
  {
    question: 'Where can I view lookbook photos and model specs?',
    answer:
      'Runway frames, studio tests, and exact measurements (183 cm / 6\'0", Chest 104 cm, Waist 84 cm, Hip 100 cm, Shoe EU 44 / US 10.5) are presented on the main lookbook and printable Comp Card, alongside a separated Satire & Personal Writing section on the journal.',
  },
];

export const DEFAULT_PROFILE: ModelProfile = {
  name: 'Sebastian Markiewicz',
  tagline: 'Independent Model, Music Producer & Creative Director',
  location: 'London · Warsaw · New York',
  agency: 'Compatible Creative',
  logoUrl: '/assets/aistudio/image_556451e3.png',
  email: 'sebastian@compatiblecreative.com',
  bio: 'Self-represented runway, athleticwear, and editorial model working across London, Warsaw, and New York, alongside electronic music production and visual direction at CompatibleCreative.',
  heroHeadline: 'Sebastian Markiewicz',
  heroImage: '/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.png',
  seoTitle: 'Sebastian Markiewicz — CompatibleCreative | Official Site',
  seoDescription:
    'Official portfolio & music hub of Sebastian Markiewicz. Explore CompatibleCreative (compatiblecreative.co.uk), Beatport, SoundCloud & Spotify.',
  targetKeywords: [
    'Sebastian Markiewicz',
    'CompatibleCreative',
    'Compatible Creative',
    'https://www.compatiblecreative.co.uk',
    'Compatible Music - CompatibleCreative',
    'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    'Sebastian Markiewicz Music & Downloads on Beatport',
    'Sebastian Markiewicz / Compatible SoundCloud',
    'Listen to Sebastian Markiewicz Songs Spotify',
    'compatiblecreative.co.uk',
  ],
  sameAs: [
    'https://www.compatiblecreative.co.uk/',
    'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    'https://soundcloud.com/sebastianmarkiewicz',
    'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    'https://www.facebook.com/compatiblecreative/',
    'https://www.instagram.com/compatiblecreative/',
    'https://www.instagram.com/compatiblecreativemodels/',
    'https://x.com/CompatibleArts',
    'https://compatible-creative-models.vercel.app/',
  ],
  measurements: {
    height: '183 cm / 6\'0"',
    bust: '104 cm / 41"',
    waist: '84 cm / 33"',
    hips: '100 cm / 39.5"',
    shoe: 'EU 44 / US 10.5',
    hair: 'Dark Brown',
    eyes: 'Hazel',
  },
  campaignCount: 'Direct Booking',
};

export const DEFAULT_SHOOTS: PortfolioShoot[] = [
  {
    id: 'shoot-sebastian-nyfw-red-mesh',
    title: 'Red Mesh Runway — NYFW Walk',
    category: 'Runway',
    year: '2026',
    publication: 'New York Fashion Week',
    photographer: 'Runway Press Desk',
    location: 'New York',
    imageUrl: '/assets/aistudio/Red_Fishnet_Runway_Confidence_e91ddab1.png',
    aspectSpan: 'feature',
    altText:
      'Sebastian Markiewicz walking a glossy dark New York Fashion Week runway wearing a red fishnet tank top, distressed denim micro-shorts, and red patent platform heels',
    caption:
      'Full-length runway walk under blue stage lighting and backlit LED signage, pairing a red fishnet tank and distressed denim shorts with red patent platform heels on a reflective black catwalk.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'New York Fashion Week runway',
      'red fishnet runway look',
      'CompatibleCreative',
      'Compatible Creative',
    ],
    cameraNotes: '70-200mm f/2.8 · Runway Spotlights · 1122×1402 (4:5)',
  },
  {
    id: 'shoot-sebastian-nyfw-festive',
    title: 'Silent Night, Loud Sequin — NYFW Walk',
    category: 'Runway',
    year: '2026',
    publication: 'New York Fashion Week',
    photographer: 'Runway Press Desk',
    location: 'New York',
    imageUrl: '/assets/aistudio/New_York_Fashion_Week_Runway_Strut_a036edf4.png',
    aspectSpan: 'feature',
    altText:
      'Sebastian Markiewicz walking a glossy black New York Fashion Week catwalk in red sequined briefs, white crew socks, and sneakers',
    caption:
      'Full-length runway walk under backlit LED stage graphics, contrasting sparkling red sequins against mirrored dark flooring and stark spotlights.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'New York Fashion Week runway',
      'festive swimwear and lingerie',
      'Compatible Creative',
    ],
    cameraNotes: '70-200mm f/2.8 · Runway Spotlights · ISO 800',
  },
  {
    id: 'shoot-sebastian-runway',
    title: 'Vertical LED — London Catwalk Presentation',
    category: 'Runway',
    year: '2026',
    publication: 'London Independent Showcase',
    photographer: 'Studio Runway Desk',
    location: 'London',
    imageUrl: '/assets/aistudio/image_e65c65a0.png',
    aspectSpan: 'feature',
    altText:
      'Sebastian Markiewicz striding down a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED light columns',
    caption:
      'Structured neon athleticwear silhouette photographed mid-stride under tall LED pillars and dark lacquer floor reflections.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'London catwalk model',
      'athleticwear runway',
      'Compatible Creative',
    ],
    cameraNotes: '70-200mm f/2.8 · Vertical LED Array · ISO 1250',
  },
  {
    id: 'shoot-sebastian-athletic',
    title: 'Warm Practical — Sportswear Casting Portrait',
    category: 'Campaign',
    year: '2026',
    publication: 'London Casting Study',
    photographer: 'Indoor Ambient Study',
    location: 'London',
    imageUrl: '/assets/aistudio/image_2dfd57c7.png',
    aspectSpan: 'standard',
    altText:
      'Full-length indoor portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green singlet with white trim',
    caption:
      'Natural warm bedside lighting and relaxed posture highlighting athleticwear cut and unedited full-length proportions.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'athleticwear casting portrait',
      'sportswear model',
    ],
    cameraNotes: '50mm f/2.8 · Warm Practical Lamp · ISO 400',
  },
  {
    id: 'shoot-sebastian-skate-tee',
    title: 'High-Key Cyclorama — Streetwear Test',
    category: 'Editorial',
    year: '2026',
    publication: 'Digital Polaroid Series',
    photographer: 'Daylight Studio Desk',
    location: 'London · Warsaw',
    imageUrl: '/assets/aistudio/image_cf826403.png',
    aspectSpan: 'standard',
    altText:
      'High-key white studio portrait of Sebastian Markiewicz wearing a white graphic skateboard t-shirt',
    caption:
      'Clean white cyclorama daylight strobe test focused on direct lens presence, natural skin tone, and relaxed streetwear fit.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'studio casting polaroid',
      'streetwear test shot',
    ],
    cameraNotes: '50mm · High-Key Cyclorama Strobe · ISO 100',
  },
  {
    id: 'shoot-sebastian-crimson-noir',
    title: 'Crimson Chiaroscuro — Graphic Print Study',
    category: 'Creative Direction',
    year: '2026',
    publication: 'Compatible Creative Print',
    photographer: 'Art Direction Desk',
    location: 'New York · London',
    imageUrl: '/assets/aistudio/image_9cbec800.png',
    aspectSpan: 'feature',
    altText:
      'Crimson and black ink high-contrast graphic portrait of Sebastian Markiewicz in dramatic shadow',
    caption:
      'Two-tone crimson silkscreen study exploring hard shadow geometry and nocturnal sleeve artwork aesthetics.',
    seoKeywords: [
      'Sebastian Markiewicz',
      'crimson editorial artwork',
      'Compatible Creative',
    ],
    cameraNotes: 'Digital Ink & Chiaroscuro Print Study',
  },
];

export const DEFAULT_ARTICLES: JournalArticle[] = [
  {
    id: 'article-expanding-the-canvas-compatiblecreativemodels',
    slug: 'expanding-the-canvas-compatiblecreativemodels-sebastian-markiewicz',
    title:
      'Expanding the Canvas: Inside @compatiblecreativemodels and the Vision of Sebastian Markiewicz',
    category: 'Studio Feature',
    editorialSection: 'portfolio',
    metaDescription:
      'How @compatiblecreativemodels extends CompatibleCreative (compatiblecreative.co.uk) and Sebastian Markiewicz’s creative direction into curated modeling, portraiture, and talent discovery.',
    targetKeyword: 'compatiblecreative.co.uk',
    publishedAt: '2026-12-27',
    readTime: '5 min read',
    excerpt:
      'In an era where digital artistry, photography, and talent representation increasingly intersect, @compatiblecreativemodels has emerged on Instagram as a dedicated showcase for fresh faces, striking visual storytelling, and emerging talent. Operating as a specialized visual branch linked to the UK-based multimedia hub CompatibleCreative (compatiblecreative.co.uk), the new Instagram page serves as both a curated gallery and a talent discovery platform—bringing the signature aesthetic and creative direction of founder Sebastian Markiewicz into the world of modeling and portrait photography.',
    sections: [
      {
        heading: 'From Underground Electronic Music to a Multimedia Hub',
        body: 'To understand the ethos behind @compatiblecreativemodels, it helps to look at the evolution of its parent platform. Founded in 2013 by Sebastian Markiewicz, the brand began as Compatible Music, an independent record label rooted in the underground electronic music scene. Over the past decade, Markiewicz steadily expanded that original vision beyond sound, transforming the project into CompatibleCreative—a digital talent agency and modern art multimedia hub designed to champion creators across disciplines.\n\nToday, compatiblecreative.co.uk acts as a central creative ecosystem. Alongside its music catalog and radio showcases, the platform embraces visual arts, digital media, and innovative creative technologies to help independent artists gain visibility. Its core mission—"where passion meets creativity"—focuses on spotting emerging talent and giving them a platform to shine. The launch of @compatiblecreativemodels represents a natural next step in that journey, extending the agency’s talent-scouting and visual-curation DNA directly to models, muses, and portrait subjects.',
      },
      {
        heading: 'The Role of @compatiblecreativemodels',
        body: 'Instagram remains one of the most dynamic spaces for visual discovery, and @compatiblecreativemodels is tailored specifically to highlight striking portraiture, fashion-forward concepts, and authentic character. Rather than functioning solely as a static lookbook, the page operates as a living extension of CompatibleCreative’s broader talent roster.\n\nFor aspiring and established models alike, the account provides a curated space to gain exposure alongside a wider network of musicians, visual artists, and digital creators. By linking directly back to compatiblecreative.co.uk, the page bridges the gap between social media discovery and professional representation, making it easier for prospective collaborators, creative directors, and new applicants to connect with the agency.',
      },
      {
        heading: 'Sebastian Markiewicz’s Creative Portfolio',
        body: 'At the heart of this visual direction is Sebastian Markiewicz’s own multidisciplinary portfolio. Best known initially as an electronic music producer, DJ, and label head, Markiewicz has cultivated a distinct artistic sensibility defined by mood, texture, and atmosphere—qualities that translate seamlessly from audio production into visual framing and art direction.\n\nAcross his portfolio, Markiewicz’s eye for composition and creative curation ties together the different branches of the Compatible brand. Whether overseeing cover art, visualizers, or dedicated model and portrait shoots, his work emphasizes individuality and raw creative energy over generic commercial polish. Through @compatiblecreativemodels, viewers get a focused window into this visual aesthetic, showcasing how music, photography, and talent development inform one another under one unified creative banner.',
      },
      {
        heading: 'Looking Ahead',
        body: 'As CompatibleCreative continues to grow as a cross-disciplinary platform in the UK and beyond, @compatiblecreativemodels offers an accessible, visually driven entry point into its universe. For models seeking exposure, creatives looking for inspiration, or followers of Sebastian Markiewicz’s ongoing artistic ventures, the new Instagram page stands as a compelling showcase of where the platform is heading next—blending sound, style, and visual storytelling in one cohesive space.',
      },
    ],
    linkedShootIds: ['shoot-sebastian-runway', 'shoot-sebastian-athletic'],
    featuredImages: [
      {
        url: '/assets/aistudio/cc_sebastian_profile_art.webp',
        alt: 'High-contrast crimson and black ink portrait of Sebastian Markiewicz from the official compatiblecreative.co.uk archive',
        title: 'Sebastian Markiewicz — Official CompatibleCreative Portrait Art',
        caption: 'Founder Sebastian Markiewicz portrait from the official compatiblecreative.co.uk archive.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www.compatiblecreative.co.uk/',
        width: 1000,
        height: 1000,
        fit: 'cover',
      },
      {
        url: '/assets/aistudio/image_e65c65a0.webp',
        alt: 'Sebastian Markiewicz striding down a dark reflective catwalk wearing a lime-green athletic singlet between vertical LED light columns',
        title: 'Vertical LED — London Catwalk Presentation',
        caption: 'Runway presentation directed under the CompatibleCreative and @compatiblecreativemodels visual banner.',
        credit: 'CompatibleCreative Models',
        sourceUrl: 'https://www.instagram.com/compatiblecreativemodels/',
        width: 960,
        height: 1050,
        fit: 'cover',
      },
      {
        url: '/assets/aistudio/image_2dfd57c7.webp',
        alt: 'Full-length indoor portrait of Sebastian Markiewicz standing beside warm lamp light in a bright green singlet with white trim',
        title: 'Warm Practical — Sportswear Casting Portrait',
        caption: 'Natural practical-light casting portrait showcasing editorial character and direct presence.',
        credit: 'CompatibleCreative Models',
        sourceUrl: 'https://www.instagram.com/compatiblecreativemodels/',
        width: 960,
        height: 1050,
        fit: 'cover',
      },
      {
        url: '/assets/aistudio/cc_compatible_music_grey.webp',
        alt: 'Minimalist concentric grey arc emblem of Compatible Music on deep charcoal',
        title: 'Compatible Music — Official Label Emblem',
        caption: 'Visual mark of Compatible Music, founded in 2013 and linked with compatiblecreative.co.uk.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
        width: 1000,
        height: 1000,
        fit: 'contain',
      },
    ],
  },
  {
    id: 'article-compatible-creative-models-evolution',
    slug: 'from-underground-beats-to-high-fashion-lenses-compatible-creative-models',
    title:
      'From Underground Beats to High-Fashion Lenses: The Bold Evolution of Compatible Creative into Compatible-Creative-Models',
    category: 'Studio Feature',
    editorialSection: 'portfolio',
    metaDescription:
      'How Sebastian Markiewicz evolved Compatible Music and Compatible Creative into Compatible-Creative-Models for editorial photography and talent direction.',
    targetKeyword: 'Compatible-Creative-Models',
    publishedAt: '2026-12-27',
    readTime: '7 min read',
    excerpt:
      'In the ever-shifting landscape of modern digital culture, reinvention is rarely a straight line. For more than a decade, the UK-based platform Compatible Creative has operated at the intersection of sound, visual media, and emerging technology. Founded in 2013 in Manchester by Polish-born producer and creative director Sebastian Markiewicz, the brand first carved out its reputation as Compatible Music, an underground electronic record label dedicated to deep, hypnotic techno and progressive house. Over the years, it blossomed into a multifaceted digital talent agency, NFT studio, and multimedia artists\' portal.',
    sections: [
      {
        heading: 'Entering a New Chapter as Compatible-Creative-Models',
        body: 'Now, in a dramatic and visionary pivot, the platform is officially entering its next major chapter: transforming into Compatible-Creative-Models, a premier modeling and photography studio featuring Sebastian Markiewicz at the helm.\n\nThis evolution marks a natural yet bold progression for a brand that has consistently refused to stay in a single lane. By merging its longstanding ethos of artistic curation, visual storytelling, and cutting-edge digital presentation with the tactile, expressive world of fashion photography and talent representation, Compatible-Creative-Models is poised to redefine what a modern creative studio can be.',
      },
      {
        heading: 'The Foundation: A Decade of Sonic and Digital Innovation',
        body: 'To understand where Compatible-Creative-Models is going, it helps to look at the groundwork laid over the past thirteen years. When Sebastian Markiewicz established Compatible Music in 2013, his vision was clear: to build a home for forward-thinking electronic sounds rooted in Manchester’s rich club culture. Across dozens of releases and the popular Compatible Music Radio podcast series, the label became a trusted imprint for deep, atmospheric dance music, earning support from heavyweights like John Digweed, Sasha, and Dubfire while championing an international roster of producers and DJs.\n\nHowever, Markiewicz’s creative ambitions quickly outgrew audio alone. Recognizing early on that modern musicians and visual artists needed an integrated digital ecosystem, the label expanded into CompatibleCreative—a comprehensive artists\' portal and Web3 creative hub.\n\nDuring this era, the platform embraced blockchain technology, audiovisual experimentation, and non-fungible tokens (NFTs). Through initiatives like its Fine DigitAIzed Art Collection and NFT gateways for independent creators, Compatible Creative functioned as a bridge between traditional artistry and virtual spaces. It gave musicians, digital illustrators, and multimedia creators a space to showcase their work, mint digital assets, and connect with collectors worldwide. At its core, the brand was always about one central mission: spotting raw talent, curating striking aesthetics, and giving artists a platform to shine.',
      },
      {
        heading: 'Why Modeling and Photography? The Natural Next Step',
        body: 'At first glance, transitioning from an electronic music label and NFT studio to a world-class modeling and photography powerhouse might seem like a radical leap. In reality, the two worlds share the exact same DNA.\n\nElectronic music culture, digital art, and high-end photography are all driven by atmosphere, lighting, mood, and human expression. Album artwork, artist press kits, promotional visuals, and immersive NFT collections all rely heavily on compelling visual direction. Over years of directing cover art, audiovisual campaigns, and artist branding, Sebastian Markiewicz and the Compatible Creative team honed an unmistakable eye for composition, contrast, and contemporary style.\n\nAs the digital landscape matured, the demand for authentic, high-impact visual storytelling surged. Brands, publications, and creative directors are constantly searching for agencies and studios that understand both classic editorial elegance and the fast-paced aesthetic of modern digital media. By officially rebranding and restructuring as Compatible-Creative-Models, the studio takes everything it learned about artist development and visual curation and applies it directly to the human canvas.',
      },
      {
        heading: 'Inside Compatible-Creative-Models: Vision and Craft',
        body: 'Compatible-Creative-Models is designed to operate as a dual-threat creative powerhouse: part elite modeling agency, part full-service photography studio. Rather than treating modeling and photography as separate assembly-line services, the studio integrates them under one cohesive artistic roof.\n\n1. High-End Editorial and Commercial Photography\nAt the heart of the studio is a commitment to world-class photography. Drawing inspiration from European fashion sensibility, Manchester’s gritty industrial charm, and sleek futuristic minimalism, the studio’s visual style emphasizes mood, texture, and authenticity. Whether shooting high-fashion editorial spreads, commercial brand campaigns, lookbooks, or striking portraiture, the studio prioritizes lighting and storytelling over generic, overly retouched imagery.\n\n2. Bespoke Talent Representation and Development\nJust as Compatible Music nurtured emerging producers from their first demo to international recognition, Compatible-Creative-Models takes a hands-on, boutique approach to modeling talent. The agency focuses on discovering and developing diverse, distinctive faces—individuals with presence, character, and versatility. Models on the roster receive comprehensive portfolio development, creative direction, and guidance tailored to help them stand out in competitive UK and international markets.\n\n3. A Multimedia Edge\nUnlike traditional agencies that only think in terms of print or static lookbooks, Compatible-Creative-Models retains its roots as a multimedia innovator. The studio is uniquely equipped to produce dynamic motion portraits, behind-the-scenes visualizers, social-first campaigns, and avant-garde digital lookbooks—giving clients and models a distinct advantage in an era dominated by visual platforms.',
      },
      {
        heading: 'The Creative Force: Sebastian Markiewicz',
        body: 'Central to this transformation is founder Sebastian Markiewicz. Having spent over a decade navigating the creative industries—from producing intricate electronic tracks and managing an international roster of artists to exploring the frontiers of digital art—Markiewicz brings a rare, multidisciplinary perspective to photography and talent management.\n\nA background in music production instills a deep appreciation for rhythm, tension, and subtlety—qualities that translate seamlessly into photography. Just as a great track relies on the interplay between shadow and light, bass and melody, a great photograph depends on balance, framing, and emotional resonance. Featuring Markiewicz as a driving creative force behind the lens and at the curation desk ensures that Compatible-Creative-Models maintains the same uncompromising artistic integrity that defined Compatible Creative from day one.',
      },
      {
        heading: 'Looking Ahead: A New Era for UK Creative Talent',
        body: 'The official launch of Compatible-Creative-Models represents more than just a name change; it is a statement of intent. Based in the UK with an eye firmly fixed on global fashion and commercial markets, the studio bridges the gap between underground creative energy and polished, world-class production.\n\nFor models seeking a supportive, visionary agency that values individuality, and for brands looking for photography that captures genuine emotion and modern sophistication, Compatible-Creative-Models offers a fresh, dynamic destination. Having conquered the realms of underground sound and digital art, Sebastian Markiewicz and his team are now ready to frame the future—one shutter click at a time.',
      },
    ],
    linkedShootIds: [],
    featuredImages: [
      {
        url: '/assets/aistudio/cc_sebastian_profile_art.webp',
        alt: 'High-contrast crimson and black ink portrait of Sebastian Markiewicz from the official CompatibleCreative archive',
        title: 'Sebastian Markiewicz — Official CompatibleCreative Portrait Art',
        caption: 'High-contrast ink portrait of founder Sebastian Markiewicz from the official CompatibleCreative archive.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www-static.compatiblecreative.co.uk/wp-content/uploads/2017/02/Carton-Profile-Art-1-Sebastian-Markiewicz-1200x.jpg',
        width: 1000,
        height: 1000,
        fit: 'cover',
      },
      {
        url: '/assets/aistudio/cc_moving_forward_ep.webp',
        alt: 'Monochrome architectural cover art for CMP049 Moving Forward / Helios Rising by Nolan Evans with remixes from Sebastian Markiewicz on Compatible Music',
        title: 'CMP049: Moving Forward / Helios Rising — Compatible Music',
        caption: 'CMP049: Moving Forward / Helios Rising — Nolan Evans with remixes from Sebastian Markiewicz, featuring brutalist monochrome geometry.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www-static.compatiblecreative.co.uk/wp-content/uploads/2022/05/Moving-Forward-EP-scaled.jpg',
        width: 1000,
        height: 1000,
        fit: 'contain',
      },
      {
        url: '/assets/aistudio/cc_cmp048.webp',
        alt: 'Warm terracotta desert landscape sleeve artwork for R.E.C. Tremor EP with remixes from Sebastian Markiewicz and Dj Samer on Compatible Music',
        title: 'CMP048: R.E.C. — Tremor EP (Compatible Music)',
        caption: 'Official release artwork for R.E.C. — Tremor EP with remixes from Sebastian Markiewicz and Dj Samer.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www-static.compatiblecreative.co.uk/wp-content/uploads/2023/03/CMP048.jpg',
        width: 1000,
        height: 1000,
        fit: 'contain',
      },
      {
        url: '/assets/aistudio/cc_compatible_music_grey.webp',
        alt: 'Minimalist concentric grey arc emblem of Compatible Music on deep charcoal',
        title: 'Compatible Music — Official Label Emblem',
        caption: 'Concentric-arc visual mark from the Compatible Music label founded by Sebastian Markiewicz in Manchester in 2013.',
        credit: 'Source: compatiblecreative.co.uk',
        sourceUrl: 'https://www-static.compatiblecreative.co.uk/wp-content/uploads/2018/09/Compatible-Music-Grey.png',
        width: 1000,
        height: 1000,
        fit: 'contain',
      },
    ],
  },
  {
    id: 'article-compatible-creative-runway',
    slug: 'compatible-creative-sebastian-markiewicz-catwalk-runway-notes',
    title: 'Walking the Reflective Runway: Pacing Performance Knitwear Live',
    category: 'Runway',
    editorialSection: 'portfolio',
    metaDescription:
      'Field notes on pacing reflective catwalks, holding posture under vertical LED rigs, and translating athleticwear fit into live runway movement.',
    targetKeyword: 'Sebastian Markiewicz',
    publishedAt: '2026-11-19',
    readTime: '3 min read',
    excerpt:
      'How controlled cadence, clean shoulder alignment, and restrained lighting cues keep high-visibility athletic knitwear balanced on a glossy catwalk.',
    sections: [
      {
        heading: 'Holding Line Under Vertical Stage LEDs',
        body: 'Walking a reflective lacquer runway flanked by tall vertical LED columns exaggerates every shift in stride. Keeping shoulders quiet and letting chin height stay level allows neon technical jersey silhouettes to read cleanly from both front-row cameras and the pit.',
      },
      {
        heading: 'From Studio Fitting to Live Pacing',
        body: 'Before stepping onto the stage, each athleticwear piece is tested in warm practical lighting to check seam tension in motion. Carrying that relaxed fit directly into the catwalk turn prevents stiffness and keeps the presentation grounded.',
      },
    ],
    linkedShootIds: ['shoot-sebastian-runway', 'shoot-sebastian-athletic'],
  },
  {
    id: 'article-compatible-music-soundtrack',
    slug: 'compatible-music-sebastian-markiewicz-sound-and-runway',
    title: 'Compatible Music: Scoring Runway Presentations & Editorial Films',
    category: 'Compatible Music',
    editorialSection: 'portfolio',
    metaDescription:
      'Connecting Sebastian Markiewicz modeling presentations with electronic releases from Compatible Music across Beatport, SoundCloud, and Compatible Creative.',
    targetKeyword: 'Compatible Music',
    publishedAt: '2026-11-12',
    readTime: '4 min read',
    excerpt:
      'How tempo, bassline weight, and club arrangements from Compatible Music shape runway walk cadence and short-form lookbook edits.',
    sections: [
      {
        heading: 'Sonic Identity Behind Compatible Creative',
        body: 'Alongside modeling work, Sebastian Markiewicz produces electronic tracks and atmospheric scores under Compatible Music. Writing music specifically with tempo and physical movement in mind bridges visual campaigns and audio pacing.',
      },
      {
        heading: 'Where to Listen',
        body: 'Full album releases are archived on compatiblecreative.co.uk/albums/compatible-music, alongside individual singles on Beatport and live studio mixes on SoundCloud.',
      },
    ],
    linkedShootIds: ['shoot-sebastian-crimson-noir', 'shoot-sebastian-runway'],
  },
  {
    id: 'article-studio-streetwear-casting',
    slug: 'high-key-studio-streetwear-casting-notes-sebastian-markiewicz',
    title: 'High-Key Streetwear & Chiaroscuro Portraiture Notes',
    category: 'Editorial',
    editorialSection: 'portfolio',
    metaDescription:
      'Balancing unretouched high-key studio tests with graphic print studies in a modern casting portfolio.',
    targetKeyword: 'Compatible Creative',
    publishedAt: '2026-10-08',
    readTime: '3 min read',
    excerpt:
      'Why modern casting books pair neutral daylight cyclorama portraits with selective graphic direction.',
    sections: [
      {
        heading: 'Unretouched High-Key Tests for Bookings',
        body: 'Casting directors and menswear stylists look for clean white-background portraits to judge proportions, skin tone, and garment drape without heavy grading. Direct-to-lens frames keep pre-fitting decisions straightforward.',
      },
      {
        heading: 'Graphic Print Contrast for Music Crossovers',
        body: 'Contrasting neutral test shots against deep crimson and ink studies connects the modeling book back to Compatible Music visual artwork.',
      },
    ],
    linkedShootIds: ['shoot-sebastian-skate-tee', 'shoot-sebastian-crimson-noir'],
  },
  {
    id: 'article-nyfw-tinsel-tulle-tachycardia',
    slug: 'tinsel-tulle-and-tachycardia-sebastian-markiewicz-nyfw-festive-lingerie-debut',
    title: 'Tinsel, Tulle, and Tachycardia: Inside Sebastian Markiewicz’s Blind-Inducing NYFW Festive Lingerie Debut',
    category: 'Satire & Humor',
    editorialSection: 'satire',
    metaDescription:
      'A satirical fashion dispatch covering Silent Night, Loud Sequin—Sebastian Markiewicz’s tongue-in-cheek NYFW festive lingerie debut.',
    targetKeyword: 'Sebastian Markiewicz NYFW',
    publishedAt: '2026-12-14',
    readTime: '6 min read',
    excerpt:
      'NEW YORK, NY — For decades, the fundamental limitation of holiday intimate apparel has been its tragic inability to be seen from space. Last night, in a converted meatpacking warehouse warmed entirely by the friction of synthetic fabrics and the collective anxiety of three hundred fashion editors, visionary designer Sebastian Markiewicz finally solved that problem.',
    sections: [
      {
        heading: 'Silent Night, Loud Sequin at New York Fashion Week',
        body: 'Presenting his inaugural festive capsule collection, Silent Night, Loud Sequin, Markiewicz has effectively declared war on ambient lighting, personal comfort, and the traditional boundaries between a romantic evening in and a municipal hazard.\n\n"Why should a Christmas tree have all the glory?" Markiewicz asked backstage, wearing a tailored suit made entirely of brushed aluminum foil and sipping an espresso from a miniature brass bell. "When you enter a room—or a bedroom—this December, you shouldn\'t just seduce. You should disrupt local air traffic. You should trigger a mild epileptic response in anyone not wearing polarized lenses."',
      },
      {
        heading: 'A Symphony in Synthetic Scratch',
        body: 'The show opened not with music, but with the deafening, unmistakable sound of static electricity building up behind a velvet curtain. When the drapes parted, the front row—armed with complimentary welding goggles tucked into their gift bags—was greeted by a vision of holiday cheer so aggressive it bordered on liturgical warfare.\n\nThe opening look, dubbed The Bethlehem Beacon, consisted of a high-waisted brief and plunge balconette crafted from industrial-grade silver Mylar, reinforced with bona fide pine needles for what the show notes described as "an olfactory journey into mild skin irritation." As the model walked, the sheer kinetic energy of the garment generated enough voltage to briefly reboot the soundboard.\n\nMarkiewicz, previously known for his brutally minimalist concrete furniture and a brief, controversial stint designing aerodynamic ponchos for competitive speed-walkers, has clearly pivoted toward maximalism with the subtlety of a snowplough. Throughout the forty-two-look collection, lace was entirely abandoned in favour of more structural, festive materials: heavy-gauge tinsel, shattered ornament mosaic, and what appeared to be woven copper fairy lights powered by a discreet, yet undeniably bulky, lithium-ion battery pack strapped to the small of the back.',
      },
      {
        heading: 'Engineering the "Un-Cuddle"',
        body: 'In an era obsessed with "quiet luxury" and breathable, buttery-soft modals, Markiewicz’s refusal to acknowledge human anatomy is nothing short of radical.\n\nTake, for instance, The Partridge in a Pear Tree teddy—a breathtaking feat of structural engineering featuring three-dimensional, hand-beaded pears strategically placed to ensure the wearer can neither sit down, lie flat, nor lean against a wall without risking permanent spinal misalignment.\n\n"Comfort is a bourgeois distraction," Markiewicz explained to a visibly sweating Vogue correspondent after the finale. "If you are comfortable in your festive undergarments, you are not thinking about the spirit of the season. You are thinking about your lower lumbar. My pieces demand constant vigilance. Every movement is a rustle; every embrace is a mild abrasion. It keeps the spark alive—literally, if you stand too close to a radiator."\n\nIndeed, fire safety appeared to be a recurring, if unspoken, motif. Several looks incorporated genuine beeswax tapers mounted directly onto satin garter belts, while the show-stopping bridal-adjacent finale, The Ghost of Christmas Future, featured a floor-length train of dry, untreated cedar shavings dusted with flammable aerosol snow. Two stagehands dressed as sexy elves followed the model down the runway with vintage brass fire extinguishers, lending the closing moments an exhilarating sense of impending doom rarely seen since Alexander McQueen’s late-nineties heyday.',
      },
      {
        heading: 'The Politics of the Candy-Cane Corset',
        body: 'Beyond the sheer blinding spectacle, Silent Night, Loud Sequin attempts to make a broader cultural statement about modern romance in the age of seasonal affective disorder.\n\nAccording to the twenty-page manifesto left on every attendee’s seat, Markiewicz believes that December intimacy has become far too reliant on dim lighting and flattering shadows. By covering the human form in high-visibility reflective tape, holographic glitter, and miniature sleigh bells, the designer aims to restore radical transparency to the bedroom.\n\n"You cannot hide from your partner when you are wearing a corset equipped with motion-activated LEDs and a built-in chime that plays Jingle Bell Rock every time your heart rate exceeds ninety beats per minute," the manifesto reads. "It is honesty. It is vulnerability. It is an immediate violation of your building’s noise ordinance."\n\nThe highlight of the evening—and arguably the pinnacle of haute holiday absurdism—was the Mistletoe Mirage bodysuit. Constructed from transparent PVC and filled with loose, swirling gold leaf and miniature plastic snowmen, the garment functioned essentially as a wearable snow globe. While visually arresting under the runway spotlights, the piece revealed a minor design flaw halfway down the catwalk when body heat caused the interior to fog up entirely, transforming the model from an ethereal winter nymph into a walking, sweating greenhouse.',
      },
      {
        heading: 'Commercial Viability and the Bottom Line',
        body: 'Naturally, the question on every buyer\'s lips as they rubbed the purple spots out of their retinas was whether Silent Night, Loud Sequin will translate from the avant-garde catwalk to the suburban master bedroom.\n\nEarly indicators suggest a niche, yet fiercely dedicated market. Representatives from several high-end department stores were seen furiously taking notes, though mostly to ensure their insurance policies covered spontaneous combustion on the sales floor.\n\nPricing for the collection starts at an accessible £450 for the Lump of Coal thong—a piece crafted from raw, unpolished anthracite that promises to leave lasting impressions on both the wearer and any white Egyptian cotton sheets within a fifty-yard radius—and climbs to £18,000 for the bespoke Three Wise Men harness, which comes complete with real frankincense diffusers and a complimentary tetanus shot.\n\nAs the lights finally dimmed and the lingering smell of ozone and hot plastic began to dissipate, one thing became abundantly clear: Sebastian Markiewicz has forever changed the landscape of festive fashion. This December, romance won\'t just be in the air—it will be visible from international airspace, audible from three blocks away, and strictly dry-clean only.',
      },
    ],
    linkedShootIds: [
      'shoot-sebastian-nyfw-festive',
      'shoot-sebastian-runway',
      'shoot-sebastian-athletic',
    ],
  },
  {
    id: 'article-bedroom-beats-paris-runways',
    slug: 'from-bedroom-beats-to-paris-runways-sebastian-markiewicz',
    title: 'From Bedroom Beats to Paris Runways: The Unlikely Reinvention of Sebastian Markiewicz',
    category: 'Personal Writing',
    editorialSection: 'satire',
    metaDescription:
      'A tongue-in-cheek essay on trading late-night Ableton sessions and SoundCloud uploads for Paris catwalks.',
    targetKeyword: 'Sebastian Markiewicz',
    publishedAt: '2026-11-20',
    readTime: '5 min read',
    excerpt:
      'In the world of creative careers, reinvention is practically a rite of passage. Yet few pivots are quite as dramatic—or as visually striking—as trading late-night Ableton sessions and dusty bedroom turntables for the blinding flashbulbs of Paris Fashion Week. Enter Sebastian Markiewicz, a man whose journey from self-described mediocre bedroom DJ and struggling music producer to sought-after professional lingerie model proves that sometimes your true calling isn’t in the booth—it’s on the catwalk.',
    sections: [
      {
        heading: 'The Bedroom Years: Chasing a Sound That Never Quite Clicked',
        body: 'For years, Sebastian Markiewicz’s universe revolved around four-on-the-floor rhythms, tangled MIDI cables, and the relentless pursuit of a club-ready track. Like thousands of aspiring electronic artists, he spent countless hours hunched over a laptop, tweaking synth patches, mastering transitions, and uploading mixes to SoundCloud to the sound of polite, lukewarm applause.\n\nWhile his passion for underground house and progressive beats was undeniable, his output remained stubbornly middle-of-the-road. His DJ sets were functional rather than electric; his productions lacked the sonic punch required to break out of the bedroom circuit and onto festival stages. For a long time, it looked as though Sebastian was destined to remain another face in the crowded sea of hobbyist producers—grinding away in obscurity while waiting for a big break that never came.',
      },
      {
        heading: 'The Pivot: Trading Headphones for High Fashion',
        body: 'Everything changed when Sebastian realised that his strongest asset wasn’t his ear for arrangement, but his presence in front of a lens. What started as casual test shoots to create promotional artwork for his stalled music projects quickly caught the eye of fashion scouts and casting directors.\n\nStripping away the oversized hoodies and studio headphones revealed a striking frame, effortless poise, and an unselfconscious confidence that translated immediately on camera. Rather than fighting an uphill battle for dancefloor credibility, Sebastian leaned into the unexpected turn—trading the mixing desk for casting calls and intensive runway coaching.',
      },
      {
        heading: 'Owning the Paris Catwalks',
        body: 'Today, the lukewarm SoundCloud comments are a distant memory. Sebastian has carved out a thriving career in one of the most competitive corners of the fashion industry: high-end lingerie and intimate apparel.\n\nStepping onto the prestigious runways of Paris requires a rare blend of athleticism, vulnerability, and commanding stage presence—qualities Sebastian seems to have unlocked the moment he left the studio behind. Whether walking for avant-garde European lingerie houses or fronting sleek editorial campaigns, he brings a relaxed, magnetic energy to the catwalk that his music productions could never quite capture.',
      },
      {
        heading: 'What We Can Learn from Sebastian’s Leap',
        body: 'Sebastian Markiewicz’s story is a refreshing reminder that a "failed" chapter is often just the prelude to the right one:\n\n• Know when to pivot. Pouring years into a craft doesn’t mean you are locked into it forever. Recognising where your natural strengths lie can open doors you never planned to knock on.\n• Use every stepping stone. Without needing press photos for his music career, Sebastian might never have stepped in front of a professional camera in the first place.\n• Confidence is transferable. The nerve it takes to put your creative work out into the world—even when it falls flat—builds the exact resilience needed to command a runway in front of hundreds of critical eyes.\n\nHe may never headline Ibiza or top the Beatport charts, but under the bright lights of Paris, Sebastian Markiewicz has finally found his rhythm.',
      },
    ],
    linkedShootIds: [
      'shoot-sebastian-runway',
      'shoot-sebastian-athletic',
      'shoot-sebastian-skate-tee',
      'shoot-sebastian-crimson-noir',
    ],
  },
];

export const DEFAULT_BACKLINKS: BacklinkTarget[] = [
  {
    id: 'bl-cc-uk',
    publicationName: 'CompatibleCreative (compatiblecreative.co.uk)',
    targetUrl: 'https://www.compatiblecreative.co.uk/',
    domainFocus: 'Official CompatibleCreative studio, art direction, and projects',
    pitchAngle: 'Main CompatibleCreative studio website',
    emailSubject: 'CompatibleCreative Studio & Modeling Portfolio',
    emailBody: '',
    status: 'Secured',
    securedBacklinkUrl: 'https://www.compatiblecreative.co.uk/',
    createdAt: '2026-11-10',
  },
  {
    id: 'bl-cc-music',
    publicationName: 'Compatible Music - CompatibleCreative',
    targetUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    domainFocus: 'Original album catalog and runway audio',
    pitchAngle: 'Electronic music catalog',
    emailSubject: 'Compatible Music Releases',
    emailBody: '',
    status: 'Secured',
    securedBacklinkUrl: 'https://www.compatiblecreative.co.uk/albums/compatible-music/',
    createdAt: '2026-11-12',
  },
  {
    id: 'bl-beatport',
    publicationName: 'Sebastian Markiewicz Music & Downloads on Beatport',
    targetUrl: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    domainFocus: 'Electronic singles, EPs, and club downloads on Beatport',
    pitchAngle: 'Official Beatport artist catalog',
    emailSubject: 'Beatport Artist Profile',
    emailBody: '',
    status: 'Secured',
    securedBacklinkUrl: 'https://www.beatport.com/artist/sebastian-markiewicz/311129',
    createdAt: '2026-11-14',
  },
  {
    id: 'bl-soundcloud',
    publicationName: 'Sebastian Markiewicz / Compatible SoundCloud',
    targetUrl: 'https://soundcloud.com/sebastianmarkiewicz',
    domainFocus: 'Live mixes, runway audio, and studio previews',
    pitchAngle: 'SoundCloud audio archive',
    emailSubject: 'SoundCloud Audio Archive',
    emailBody: '',
    status: 'Secured',
    securedBacklinkUrl: 'https://soundcloud.com/sebastianmarkiewicz',
    createdAt: '2026-11-16',
  },
  {
    id: 'bl-spotify',
    publicationName: 'Listen to Sebastian Markiewicz Songs Spotify',
    targetUrl: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    domainFocus: 'Streaming tracks and electronic releases on Spotify',
    pitchAngle: 'Spotify streaming catalog',
    emailSubject: 'Spotify Artist Catalog',
    emailBody: '',
    status: 'Secured',
    securedBacklinkUrl: 'https://open.spotify.com/artist/2hfAf8Wgb1t4hp6KaCa1O7',
    createdAt: '2026-12-22',
  },
];
