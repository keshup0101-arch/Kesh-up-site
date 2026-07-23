export type Lang = 'es' | 'en';

export type CategoryKey = 'all' | 'branding' | 'web' | 'uxui' | 'illustration';

export type ServiceItem = {
  title: string;
  start: string;
  do: string;
  aim: string;
  details: string;
  price: string;
};

export type TranslationShape = {
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    contact: string;
    wordmark: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      titleAccent: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      keshSpeech: string;
      doodleArrowLabel: string;
    };
    preview: {
      sectionEyebrow: string;
      sectionTitle: string;
      sectionSubtitle: string;
      viewAll: string;
      viewProject: string;
    };
    quote: {
      text: string;
      author: string;
      approvedLine1: string;
      approvedLine2: string;
    };
    closing: {
      stampText: string;
      note: string;
      cta: string;
    };
  };
  portfolio: {
    categories: Record<CategoryKey, string>;
  };
  footer: {
    signoff: string;
    quickLinks: string;
    social: string;
    rights: string;
    keshNote: string;
    stampLine1: string;
    stampLine2: string;
  };
  kesh: {
    placeholder: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    why: {
      eyebrow: string;
      body: string;
    };
    how: {
      eyebrow: string;
      title: string;
      cards: string[];
    };
    feel: {
      eyebrow: string;
      body: string;
    };
    inspiration: {
      eyebrow: string;
      body: string;
    };
    quote: {
      text: string;
      author: string;
    };
    closing: {
      body: string;
      cta: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    heroCta: string;
    heroCtaSecondary: string;
    keshSpeech: string;
    chaptersEyebrow: string;
    chaptersIntro: string;
    mainCta: string;
    items: {
      landing: ServiceItem;
      websites: ServiceItem;
      stores: ServiceItem;
      branding: ServiceItem;
    };
  };
  pages: {
    services: { eyebrow: string; title: string; note: string };
    portfolio: { eyebrow: string; title: string; note: string };
    project: { eyebrow: string; title: string; note: string };
    contact: { eyebrow: string; title: string; note: string };
    notFound: { eyebrow: string; title: string; note: string };
  };
};

export const translations: Record<Lang, TranslationShape> = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      services: 'Servicios',
      portfolio: 'Portfolio',
      contact: 'Contacto',
      wordmark: 'Keshup',
    },
    home: {
      hero: {
        eyebrow: 'Estudio freelance de diseño y desarrollo web',
        title: 'Cuadernos que se convierten en sitios',
        titleAccent: 'sitios',
        subtitle:
          'Hola, soy Keshup. Diseño y desarrollo webs a mano, con la paciencia de un boceto y la precisión de un commit. Hojea el cuaderno y mira cómo trabajo.',
        ctaPrimary: 'Ver portfolio',
        ctaSecondary: 'Hablemos',
        keshSpeech: '¡Hola! Soy Kesh, te llevo a dar un recorrido.',
        doodleArrowLabel: 'empieza por aquí',
      },
      preview: {
        sectionEyebrow: 'Una ojeada al cuaderno',
        sectionTitle: 'Proyectos destacados',
        sectionSubtitle:
          'Tres páginas sueltas del cuaderno. Cada una tiene su propia historia, garabatos incluidos.',
        viewAll: 'Ver todo el portfolio',
        viewProject: 'Abrir proyecto',
      },
      quote: {
        text: 'Cada sitio empieza como un garabato que nadie entiende. Mi trabajo es que, al final, lo entiendan todos.',
        author: '— Kesh',
        approvedLine1: 'KESH APRUEBA',
        approvedLine2: '100%',
      },
      closing: {
        stampText: '¿Hablamos?',
        note: 'Si tu proyecto necesita un par de manos (y un cuaderno), escríbeme.',
        cta: 'Empezar una conversación',
      },
    },
    portfolio: {
      categories: {
        all: 'Todo',
        branding: 'Branding',
        web: 'Desarrollo web',
        uxui: 'UX/UI',
        illustration: 'Ilustración',
      },
    },
    footer: {
      signoff: 'Hecho a mano, página a página.',
      quickLinks: 'Enlaces rápidos',
      social: 'Redes',
      rights: 'Keshup · Estudio freelance',
      keshNote: 'Gracias por llegar hasta la última página. Vuelve cuando quieras.',
      stampLine1: 'HECHO A MANO',
      stampLine2: 'SINCE 2026',
    },
    kesh: {
      placeholder: 'KESH',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Una carta dentro del cuaderno',
      subtitle: 'Antes de mostrarte proyectos, quiero que sepas cómo pienso.',
      why: {
        eyebrow: 'El porqué de Keshup',
        body: 'Keshup no nació para ser un portafolio más. Nació para demostrar algo antes incluso de que leas una sola línea: que la creatividad se puede notar en cada detalle, no solo en la idea principal.',
      },
      how: {
        eyebrow: 'Cómo trabajo',
        title: 'Cuatro notas sueltas sobre mi forma de pensar',
        cards: [
          'No busco que algo sea bonito. Busco que no tenga ni un solo error que mencionar.',
          'Prefiero invertir semanas pensando un concepto antes que terminar rápido algo que se parezca a cualquier otro portafolio de internet.',
          'Si una solución está de moda pero no representa lo que es Keshup, la descarto — aunque sea más fácil de hacer.',
          'Cada efecto visual tiene que ganarse su lugar. Si no aporta nada a la experiencia, no existe.',
        ],
      },
      feel: {
        eyebrow: 'Lo que quiero que sientas',
        body: 'Quiero que primero quieras explorar el sitio, y solo después descubras quién soy y qué hago. El impacto visual va antes que la información.',
      },
      inspiration: {
        eyebrow: 'De dónde viene la inspiración',
        body: 'Me inspiran los cuadernos de bocetos, los escritorios limpios, una taza de café y el silencio necesario para que una idea buena aparezca. También las películas animadas donde cada escena esconde detalles que solo notas la segunda vez que las ves — quiero que esta web funcione igual.',
      },
      quote: {
        text: 'Quiero ser esa persona de la que no tengan un error que mencionar. Que cada detalle esté cubierto, y que se note que esto es diferente a cualquier otra cosa — al menos en estilo.',
        author: '— Kesh',
      },
      closing: {
        body: 'Si esto te representa o simplemente te dio curiosidad, el resto del cuaderno está abierto.',
        cta: 'Ver portfolio',
      },
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Hojas y recortes del taller',
      subtitle: 'Cuatro capítulos sueltos del cuaderno. Cada uno cuenta cómo trabajo, sin catálogo ni precios grandes.',
      heroCta: 'Hojea los capítulos',
      heroCtaSecondary: 'Hablemos',
      keshSpeech: 'Te enseño lo que hago en el taller.',
      chaptersEyebrow: 'Capítulos del taller',
      chaptersIntro: 'No es un catálogo. Es una mesa de trabajo con hojas sueltas: cada servicio es un capítulo con su propia textura, rotación y soporte.',
      mainCta: 'Abramos una nueva página',
      items: {
        landing: {
          title: 'Landing Pages',
          start: 'Alguien llega con una idea que cabe en una sola página pero necesita contar algo grande. A veces es un lanzamiento, a veces una campaña, a veces solo la necesidad de existir en internet de forma memorable.',
          do: 'Diseño la página completa de principio a fin: estructura del mensaje, dirección visual, copy, animaciones que acompañan sin estorbar y desarrollo limpio que carga rápido.',
          aim: 'Que el visitante entienda de qué va el proyecto en los primeros tres segundos y sienta, sin poder explicarlo del todo, que esa página tiene algo que las demás no tienen.',
          details: 'El tempo de las animaciones se calibra para que el ojo descanse entre secciones. Los espacios en blanco no son accidente — son los que dejan respirar al contenido.',
          price: 'Desde $800',
        },
        websites: {
          title: 'Sitios web personalizados',
          start: 'Un negocio o proyecto personal que ya pasó la fase de “cualquier página me sirve”. Necesita algo que se sienta propio, no una plantilla con el logo cambiado.',
          do: 'Construyo sitios a medida: arquitectura de páginas, sistema de diseño coherente, componentes reutilizables y desarrollo con código que se puede mantener sin mí.',
          aim: 'Que el sitio se sienta como una extensión de la marca, no como un contenedor de información. Que cada página tenga razón de existir.',
          details: 'Los hover states de los botones duran exactamente lo que tarda el ojo en registrar el cambio. El footer no es un cajón de sastre — tiene su propia composición.',
          price: 'Desde $1,500',
        },
        stores: {
          title: 'Tiendas online',
          start: 'Alguien tiene un producto físico o digital y necesita venderlo sin que la tienda parezca un spreadsheet con botones de comprar.',
          do: 'Diseño y desarrollo la tienda completa: fichas de producto, carrito, flujo de pago, emails transaccionales y la lógica de inventario que realmente necesita.',
          aim: 'Que comprar se sienta fácil y agradable, no como llenar un formulario del banco. Que el producto se vea tan bien como en la vida real.',
          details: 'El botón de “añadir al carrito” tiene un micro-feedback que dura 280ms — lo suficiente para sentirse vivo, lo bastante corto para no estorbar.',
          price: 'Desde $2,000',
        },
        branding: {
          title: 'Branding e identidad visual',
          start: 'Un proyecto que necesita una identidad completa, no solo un logo. A veces es una marca nueva, a veces un rediseño de algo que ya existe pero no representa lo que es ahora.',
          do: 'Construyo el sistema visual completo: paleta, tipografías, elementos gráficos, guía de uso y las piezas clave para que la identidad funcione en cualquier soporte.',
          aim: 'Que la identidad se sienta inevitable — como si no pudiera ser de otra manera. Que cada pieza refuerce la misma idea sin repetirse literalmente.',
          details: 'Los colores de la paleta se prueban en al menos tres contextos distintos antes de aprobarlos. La tipografía se calibra con tracking manual, no con el default.',
          price: 'Desde $1,200',
        },
      },
    },
    pages: {
      services: {
        eyebrow: 'Servicios',
        title: 'Hojas y recortes del taller',
        note: 'Cada servicio se está pegando al cuaderno. En proceso.',
      },
      portfolio: {
        eyebrow: 'Portfolio',
        title: 'El cuaderno completo',
        note: 'Estoy organizando las páginas del portfolio. Casi listo.',
      },
      project: {
        eyebrow: 'Proyecto',
        title: 'Página de proyecto',
        note: 'El detalle de cada proyecto se está bocetando.',
      },
      contact: {
        eyebrow: 'Contacto',
        title: 'Hablemos',
        note: 'El formulario se está dibujando. Pronto podrá escribirme aquí.',
      },
      notFound: {
        eyebrow: '404',
        title: 'Esta página se perdió entre los bocetos',
        note: 'No encontré esta página en el cuaderno. Vuelve al inicio.',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      contact: 'Contact',
      wordmark: 'Keshup',
    },
    home: {
      hero: {
        eyebrow: 'Freelance web design & development studio',
        title: 'Sketchbooks that turn into websites',
        titleAccent: 'websites',
        subtitle:
          "Hi, I'm Keshup. I design and build websites by hand — with the patience of a sketch and the precision of a commit. Flip through the notebook and see how I work.",
        ctaPrimary: 'View portfolio',
        ctaSecondary: "Let's talk",
        keshSpeech: "Hi there! I'm Kesh, let me show you around.",
        doodleArrowLabel: 'start here',
      },
      preview: {
        sectionEyebrow: 'A peek at the notebook',
        sectionTitle: 'Featured projects',
        sectionSubtitle:
          'Three loose pages from the notebook. Each one has its own story, doodles included.',
        viewAll: 'View full portfolio',
        viewProject: 'Open project',
      },
      quote: {
        text: 'Every site starts as a doodle no one understands. My job is to make sure, by the end, everyone does.',
        author: '— Kesh',
        approvedLine1: 'KESH APPROVED',
        approvedLine2: '100%',
      },
      closing: {
        stampText: "Let's talk?",
        note: 'If your project needs a pair of hands (and a notebook), write to me.',
        cta: 'Start a conversation',
      },
    },
    portfolio: {
      categories: {
        all: 'All',
        branding: 'Branding',
        web: 'Web dev',
        uxui: 'UX/UI',
        illustration: 'Illustration',
      },
    },
    footer: {
      signoff: 'Made by hand, page by page.',
      quickLinks: 'Quick links',
      social: 'Social',
      rights: 'Keshup · Freelance studio',
      keshNote: 'Thanks for making it to the last page. Come back anytime.',
      stampLine1: 'MADE BY HAND',
      stampLine2: 'SINCE 2026',
    },
    kesh: {
      placeholder: 'KESH',
    },
    about: {
      eyebrow: 'About me',
      title: 'A letter inside the notebook',
      subtitle: 'Before I show you any projects, I want you to know how I think.',
      why: {
        eyebrow: 'Why Keshup exists',
        body: 'Keshup wasn’t born to be just another portfolio. It was born to prove something before you read a single line: that creativity can be felt in every detail, not just in the main idea.',
      },
      how: {
        eyebrow: 'How I work',
        title: 'Four loose notes on how I think',
        cards: [
          'I don’t aim for something to be pretty. I aim for there not to be a single flaw worth mentioning.',
          'I’d rather spend weeks thinking through a concept than quickly finish something that looks like any other portfolio on the internet.',
          'If a solution is trendy but doesn’t represent what Keshup is, I drop it — even if it’s easier to make.',
          'Every visual effect has to earn its place. If it adds nothing to the experience, it doesn’t exist.',
        ],
      },
      feel: {
        eyebrow: 'What I want you to feel',
        body: 'I want you to want to explore the site first, and only then discover who I am and what I do. Visual impact comes before information.',
      },
      inspiration: {
        eyebrow: 'Where the inspiration comes from',
        body: 'I’m inspired by sketchbooks, clean desks, a cup of coffee, and the quiet needed for a good idea to appear. Also by animated films where every scene hides details you only notice the second time you watch them — I want this site to work the same way.',
      },
      quote: {
        text: 'I want to be the person nobody can find a flaw in. Every detail covered, and a sense that this is different from anything else — at least in style.',
        author: '— Kesh',
      },
      closing: {
        body: 'If this represents you, or it simply made you curious, the rest of the notebook is open.',
        cta: 'View portfolio',
      },
    },
    services: {
      eyebrow: 'Services',
      title: 'Pages and cuttings from the studio',
      subtitle: 'Four loose chapters from the notebook. Each one tells how I work — no catalog, no big prices.',
      heroCta: 'Flip through the chapters',
      heroCtaSecondary: "Let's talk",
      keshSpeech: 'Let me show you what I do in the studio.',
      chaptersEyebrow: 'Studio chapters',
      chaptersIntro: 'It’s not a catalog. It’s a worktable with loose sheets: each service is a chapter with its own texture, rotation, and support.',
      mainCta: "Let's open a new page",
      items: {
        landing: {
          title: 'Landing Pages',
          start: 'Someone arrives with an idea that fits on a single page but needs to say something big. Sometimes it’s a launch, sometimes a campaign, sometimes just the need to exist online in a memorable way.',
          do: 'I design the full page end-to-end: message structure, art direction, copy, animations that accompany without getting in the way, and clean development that loads fast.',
          aim: 'So the visitor understands what the project is about in the first three seconds and feels, without quite being able to explain it, that this page has something the others don’t.',
          details: 'The pacing of animations is calibrated so the eye rests between sections. The whitespace isn’t an accident — it’s what lets the content breathe.',
          price: 'From $800',
        },
        websites: {
          title: 'Custom websites',
          start: 'A business or personal project that’s past the “any page will do” phase. It needs something that feels like its own, not a template with the logo swapped.',
          do: 'I build custom sites: page architecture, a coherent design system, reusable components, and development with code that can be maintained without me.',
          aim: 'So the site feels like an extension of the brand, not a container for information. So every page has a reason to exist.',
          details: 'Button hover states last exactly as long as the eye takes to register the change. The footer isn’t a junk drawer — it has its own composition.',
          price: 'From $1,500',
        },
        stores: {
          title: 'Online stores',
          start: 'Someone has a physical or digital product and needs to sell it without the store looking like a spreadsheet with buy buttons.',
          do: 'I design and develop the full store: product pages, cart, checkout flow, transactional emails, and the inventory logic it actually needs.',
          aim: 'So buying feels easy and pleasant, not like filling out a bank form. So the product looks as good as it does in real life.',
          details: 'The “add to cart” button has a micro-feedback that lasts 280ms — long enough to feel alive, short enough not to get in the way.',
          price: 'From $2,000',
        },
        branding: {
          title: 'Branding & visual identity',
          start: 'A project that needs a full identity, not just a logo. Sometimes it’s a new brand, sometimes a redesign of something that already exists but no longer represents what it is now.',
          do: 'I build the complete visual system: palette, typefaces, graphic elements, usage guidelines, and the key pieces so the identity works on any medium.',
          aim: 'So the identity feels inevitable — as if it couldn’t be any other way. So every piece reinforces the same idea without literally repeating it.',
          details: 'Palette colors are tested in at least three different contexts before approval. Typography is calibrated with manual tracking, not the default.',
          price: 'From $1,200',
        },
      },
    },
    pages: {
      services: {
        eyebrow: 'Services',
        title: 'Pages and cuttings from the studio',
        note: 'Each service is being pasted into the notebook. In progress.',
      },
      portfolio: {
        eyebrow: 'Portfolio',
        title: 'The complete notebook',
        note: 'I’m organizing the portfolio pages. Almost ready.',
      },
      project: {
        eyebrow: 'Project',
        title: 'Project page',
        note: 'The detail of each project is being sketched out.',
      },
      contact: {
        eyebrow: 'Contact',
        title: 'Let’s talk',
        note: 'The form is being drawn. Soon you’ll be able to write to me here.',
      },
      notFound: {
        eyebrow: '404',
        title: 'This page got lost among the sketches',
        note: 'I couldn’t find this page in the notebook. Head back home.',
      },
    },
  },
};
