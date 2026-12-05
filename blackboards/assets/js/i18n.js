/* Languages for the blackboards site: EN (default), PT, FR, NL.
   Elements with data-i18n get their text from here, data-i18n-html their HTML.
   The choice is kept in localStorage and can be forced with ?lang=xx in the URL. */
(function () {
	var T = {
		en: {
			title_home: "Custom Blackboards",
			title_work: "Custom Blackboards | My work",
			title_contact: "Custom Blackboards | Contact",
			brand: "Custom Blackboards",
			tagline: "Hand-lettered chalkboard menus for bars, cafés and restaurants",
			price: "From €20",
			cta_sketch: "Get a free sketch",
			cta_work: "See my work",
			nav_home: "Home",
			nav_work: "My work",
			nav_contact: "Contact",
			how_title: "Bringing your vision to the blackboard",
			how_intro: "Want a blackboard that gives the right touch to your bar or restaurant? It takes three steps:",
			step1: "<strong>Tell me your idea</strong>: the size of the board, what goes on it, your style and colours. A rough idea is enough.",
			step2: "<strong>Free sketch</strong>: I draw a sketch and adjust it until you like it. Up to here it's completely free.",
			step3: "<strong>Your blackboard</strong>: we agree on the price (from €20, depending mostly on materials) and I bring your blackboard to life.",
			updated: "December 2026",
			work_title: "Some of my work",
			work_cta: "Like what you see?",
			contact_title: "Contact",
			contact_intro: "Send me a message with the size of your board and what you'd like on it: I'll get back to you with a free sketch.",
			where: "Where",
			place: "Brussels, Belgium",
			phone: "Phone",
			whatsapp: "WhatsApp",
			email: "Email"
		},
		pt: {
			title_home: "Menu feito à mão",
			title_work: "Menu feito à mão | Os meus trabalhos",
			title_contact: "Menu feito à mão | Contactos",
			brand: "Menu feito à mão",
			tagline: "Menus em quadro de giz, escritos à mão, para bares, cafés e restaurantes",
			price: "A partir de 20€",
			cta_sketch: "Peça um esboço grátis",
			cta_work: "Veja os meus trabalhos",
			nav_home: "Início",
			nav_work: "Os meus trabalhos",
			nav_contact: "Contactos",
			how_title: "Da sua ideia ao quadro",
			how_intro: "Quer um quadro que dê o toque certo ao seu bar ou restaurante? São só três passos:",
			step1: "<strong>Conte-me a sua ideia</strong>: o tamanho do quadro, o conteúdo, o estilo e as cores. Basta uma ideia geral.",
			step2: "<strong>Esboço gratuito</strong>: faço um esboço e ajusto-o até gostar. Até aqui é totalmente grátis.",
			step3: "<strong>O seu quadro</strong>: combinamos o preço (a partir de 20€, depende sobretudo dos materiais) e dou vida ao seu quadro.",
			updated: "Dezembro de 2026",
			work_title: "Alguns dos meus trabalhos",
			work_cta: "Gosta do que vê?",
			contact_title: "Contactos",
			contact_intro: "Envie-me uma mensagem com o tamanho do quadro e o que gostaria de ter nele: respondo com um esboço gratuito.",
			where: "Onde",
			place: "Bruxelas, Bélgica",
			phone: "Telefone",
			whatsapp: "WhatsApp",
			email: "Email"
		},
		fr: {
			title_home: "Ardoises sur mesure",
			title_work: "Ardoises sur mesure | Mes réalisations",
			title_contact: "Ardoises sur mesure | Contact",
			brand: "Ardoises sur mesure",
			tagline: "Menus sur ardoise écrits à la main pour bars, cafés et restaurants",
			price: "À partir de 20 €",
			cta_sketch: "Demander un croquis gratuit",
			cta_work: "Voir mes réalisations",
			nav_home: "Accueil",
			nav_work: "Mes réalisations",
			nav_contact: "Contact",
			how_title: "Votre idée, sur ardoise",
			how_intro: "Vous voulez une ardoise qui donne la touche parfaite à votre bar ou restaurant ? Cela se fait en trois étapes :",
			step1: "<strong>Racontez-moi votre idée</strong> : la taille de l'ardoise, le contenu, votre style et vos couleurs. Une idée générale suffit.",
			step2: "<strong>Croquis gratuit</strong> : je dessine un croquis et je l'ajuste jusqu'à ce qu'il vous plaise. Jusqu'ici, c'est entièrement gratuit.",
			step3: "<strong>Votre ardoise</strong> : nous fixons le prix (à partir de 20 €, selon surtout les matériaux) et je donne vie à votre ardoise.",
			updated: "Décembre 2026",
			work_title: "Quelques réalisations",
			work_cta: "Ça vous plaît ?",
			contact_title: "Contact",
			contact_intro: "Envoyez-moi un message avec la taille de votre ardoise et ce que vous voulez y voir : je vous réponds avec un croquis gratuit.",
			where: "Où",
			place: "Bruxelles, Belgique",
			phone: "Téléphone",
			whatsapp: "WhatsApp",
			email: "E-mail"
		},
		nl: {
			title_home: "Krijtborden op maat",
			title_work: "Krijtborden op maat | Mijn werk",
			title_contact: "Krijtborden op maat | Contact",
			brand: "Krijtborden op maat",
			tagline: "Handgeschreven krijtbordmenu's voor bars, cafés en restaurants",
			price: "Vanaf €20",
			cta_sketch: "Vraag een gratis schets aan",
			cta_work: "Bekijk mijn werk",
			nav_home: "Home",
			nav_work: "Mijn werk",
			nav_contact: "Contact",
			how_title: "Jouw idee op het krijtbord",
			how_intro: "Wil je een krijtbord dat precies de juiste sfeer geeft aan je bar of restaurant? Dat gaat in drie stappen:",
			step1: "<strong>Vertel me je idee</strong>: de grootte van het bord, wat erop moet, je stijl en kleuren. Een ruw idee is genoeg.",
			step2: "<strong>Gratis schets</strong>: ik maak een schets en pas die aan tot je tevreden bent. Tot hier is alles gratis.",
			step3: "<strong>Jouw krijtbord</strong>: we spreken de prijs af (vanaf €20, vooral afhankelijk van de materialen) en ik breng je krijtbord tot leven.",
			updated: "December 2026",
			work_title: "Een deel van mijn werk",
			work_cta: "Bevalt het je?",
			contact_title: "Contact",
			contact_intro: "Stuur me een bericht met de grootte van je bord en wat je erop wilt: ik stuur je een gratis schets.",
			where: "Waar",
			place: "Brussel, België",
			phone: "Telefoon",
			whatsapp: "WhatsApp",
			email: "E-mail"
		}
	};

	var KEY = 'blackboards-lang';

	function pick() {
		var fromUrl = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
		if (T[fromUrl]) { save(fromUrl); return fromUrl; }
		try { var s = localStorage.getItem(KEY); if (T[s]) return s; } catch (e) {}
		return 'en';
	}
	function save(lang) { try { localStorage.setItem(KEY, lang); } catch (e) {} }

	function apply(lang) {
		var d = T[lang];
		document.documentElement.lang = lang;
		document.querySelectorAll('[data-i18n]').forEach(function (el) {
			var v = d[el.getAttribute('data-i18n')]; if (v !== undefined) el.textContent = v;
		});
		document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
			var v = d[el.getAttribute('data-i18n-html')]; if (v !== undefined) el.innerHTML = v;
		});
		document.querySelectorAll('.lang-switch a').forEach(function (a) {
			a.classList.toggle('current', a.getAttribute('data-lang') === lang);
		});
	}

	// Switch without reloading the page (works in the nav bar and in the mobile menu)
	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('.lang-switch a');
		if (!a) return;
		e.preventDefault();
		var lang = a.getAttribute('data-lang');
		if (!T[lang]) return;
		save(lang);
		apply(lang);
		if (window.history && history.replaceState) {
			var url = new URL(window.location.href);
			url.searchParams.set('lang', lang);
			history.replaceState(null, '', url);
		}
	});

	apply(pick());
})();
