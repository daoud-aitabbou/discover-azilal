// Les lieux. Pour changer une photo : remplacez le fichier dans public/img/
export const lieux = [
  { id: 'cascades-ouzoud', photos: ['ouzoud-1', 'ouzoud-2', 'ouzoud-3'], nom: 'Cascades d’Ouzoud', type: 'Nature', secteur: 'Ouzoud', court: 'Des chutes de 110 m dans la roche rouge',
    texte: 'L’eau tombe au milieu des falaises rouges, puis rejoint la gorge de l’oued El-Abid. On admire les chutes d’en haut comme d’en bas.',
    infos: [['Hauteur', '110 m environ'], ['Depuis Azilal', '37 km, environ 35 min'], ['À prévoir', 'Chaussures de marche']] },
  { id: 'bin-el-ouidane', photos: ['lac-1'], nom: 'Lac de Bin el Ouidane', type: 'Nature', secteur: 'Bin el Ouidane', court: 'Kayak et paddle entre les montagnes',
    texte: 'Un grand lac de barrage entouré de montagnes ocre. On y vient pour les activités nautiques ou simplement pour la vue.',
    infos: [['Surface', '37 km² environ'], ['Depuis Azilal', '28 km, environ 30 min'], ['Activités', 'Kayak, paddle']] },
  { id: 'imi-n-ifri', photos: ['pont-1'], nom: 'Pont naturel d’Imi n’Ifri', type: 'Nature', secteur: 'Demnate', court: 'Une arche creusée dans la roche',
    texte: 'Son nom veut dire « la bouche de la grotte » en amazighe. Un sentier descend de la route jusqu’au fond de la gorge et passe sous l’arche.',
    infos: [['Hauteur', '70 m environ'], ['Depuis Demnate', '6 km'], ['Accès', 'Environ 300 marches']] },
  { id: 'iouaridene', photos: ['dino-1'], nom: 'Empreintes d’Iouaridène', type: 'Patrimoine', secteur: 'Demnate', court: 'Sur les pas des dinosaures',
    texte: 'Des dinosaures ont marché ici au Jurassique. Leurs empreintes, carnivores à trois doigts et grands herbivores, sont restées dans la roche rouge.',
    infos: [['Âge', 'Jurassique supérieur'], ['Depuis Demnate', '15 km environ'], ['À combiner avec', 'Imi n’Ifri, à 7 km']] },
  { id: 'ait-bouguemez', photos: ['vallee-1', 'vallee-2'], nom: 'Vallée des Aït Bouguemez', type: 'Nature', secteur: 'Aït Bouguemez', court: 'La « vallée heureuse »',
    texte: 'Des champs verts, des villages en terre et de hautes montagnes tout autour. La vallée est un point de départ pour les randonnées vers le M’Goun.',
    infos: [['Altitude', '1 800 à 2 400 m'], ['Village principal', 'Tabant'], ['Souk', 'Le dimanche']] },
  { id: 'sidi-moussa', photos: ['grenier-1', 'vallee-2'], nom: 'Grenier de Sidi Moussa', type: 'Patrimoine', secteur: 'Aït Bouguemez', court: 'Un grenier collectif sur sa colline',
    texte: 'Les familles y gardaient leurs récoltes et leurs biens. Du sommet, la vue s’ouvre sur toute la vallée, surtout au coucher du soleil.',
    infos: [['Type', 'Ancien grenier collectif'], ['Où', 'Près de Tabant'], ['Accès', 'À pied, par un sentier en montée']] },
  { id: 'zaouiat-ahansal', photos: ['ahansal-1', 'ahansal-2'], nom: 'Zaouiat Ahansal', type: 'Culture', secteur: 'Zaouiat Ahansal', court: 'Un village fortifié dans la montagne',
    texte: 'Un village isolé, connu pour son histoire religieuse et ses maisons fortifiées. Les falaises de la région attirent les grimpeurs.',
    infos: [['Activités', 'Escalade, canyoning'], ['Souk', 'Le lundi'], ['À savoir', 'Le tombeau du saint est réservé aux musulmans']] },
  { id: 'imsfrane', photos: ['imsfrane-1', 'imsfrane-2'], nom: 'Cathédrale d’Imsfrane', type: 'Nature', secteur: 'Tilougguite', court: 'Une falaise géante au-dessus des pins',
    texte: 'Une masse de roche rouge si haute qu’on l’appelle la cathédrale. Le trajet est long, prévoyez la journée.',
    infos: [['Depuis Azilal', '98 km, environ 2 h 10'], ['Type', 'Site rocheux naturel'], ['À prévoir', 'Eau et pique-nique']] },
]
export const activites = [
  { id: 'randonnee', photos: ['vallee-1', 'mule-1', 'vallee-2'], nom: 'La marche', court: 'De la balade facile au trek vers le M’Goun',
    texte: 'On marche de village en village dans la vallée des Aït Bouguemez, ou plusieurs jours vers le M’Goun, l’un des plus hauts sommets du Maroc. Des mulets peuvent porter les bagages.',
    infos: [['Où', 'Aït Bouguemez, M’Goun'], ['Point culminant', 'Plus de 4 000 m'], ['Niveau', 'Facile à difficile'], ['À prévoir', 'Eau, chaussures de marche, guide en montagne']], lieux: ['ait-bouguemez', 'sidi-moussa'] },
  { id: 'escalade', photos: ['taghia-1', 'imsfrane-2'], nom: 'L’escalade', court: 'Les grandes falaises de Taghia',
    texte: 'Près de Zaouiat Ahansal, le cirque de Taghia attire des grimpeurs du monde entier. Le village se rejoint à pied depuis Zaouiat Ahansal.',
    infos: [['Où', 'Taghia, près de Zaouiat Ahansal'], ['Niveau', 'Grimpeurs confirmés'], ['À prévoir', 'Casque, corde et guide local']], lieux: ['zaouiat-ahansal', 'imsfrane'] },
  { id: 'kayak', photos: ['lac-1', 'peche-1'], nom: 'Kayak et paddle', court: 'Sur l’eau calme de Bin el Ouidane',
    texte: 'Le lac est calme et entouré de montagnes : un bon endroit pour essayer le kayak ou le paddle en famille.',
    infos: [['Où', 'Lac de Bin el Ouidane'], ['Niveau', 'Débutants bienvenus'], ['À prévoir', 'Gilet de sauvetage, crème solaire']], lieux: ['bin-el-ouidane'] },
  { id: 'rafting', photos: ['imsfrane-1', 'taghia-1'], nom: 'Rafting et canyoning', court: 'L’oued Ahansal à la fonte des neiges',
    texte: 'Quand la neige fond, l’oued Ahansal se remplit et des sorties en kayak et en rafting partent près de Tilougguite. Les gorges de la région se prêtent aussi au canyoning.',
    infos: [['Où', 'Oued Ahansal, Tilougguite'], ['Quand', 'À la fonte des neiges'], ['À prévoir', 'Toujours avec un encadrant, jamais après un orage']], lieux: ['imsfrane', 'zaouiat-ahansal'] },
  { id: 'peche', photos: ['peche-1', 'lac-1'], nom: 'La pêche', court: 'Au bord du lac, face aux montagnes',
    texte: 'Les rives rouges de Bin el Ouidane sont un coin tranquille pour pêcher, tôt le matin ou en fin de journée.',
    infos: [['Où', 'Lac de Bin el Ouidane'], ['Niveau', 'Pour tous'], ['À savoir', 'Renseignez-vous sur le permis de pêche']], lieux: ['bin-el-ouidane'] },
]

// Source principale : Guide des troupes des arts populaires de la région Tadla-Azilal (OCADD)
export const culture = [
  { id: 'mariage', photos: ['henne-1'], legende: 'Photo d’illustration : henné d’un mariage marocain', nom: 'Le mariage', court: 'Une fête chantée du henné jusqu’à l’arrivée de la mariée',
    texte: 'Dans les villages amazighs, le mariage est l’affaire de tous. Les femmes accompagnent chaque étape avec l’asnimmer, des chants de bénédiction transmis de mère en fille.',
    titre: 'Les grands moments',
    etapes: [['Les youyous', 'Ils ouvrent la cérémonie et annoncent la fête.'], ['Le tri du blé', 'Les femmes préparent le grain ensemble, en chantant.'], ['Le henné', 'On l’applique à la mariée pendant que les femmes chantent.'], ['La parure', 'La mariée est coiffée et habillée. Les chants célèbrent sa beauté.'], ['Le départ', 'Elle quitte la maison de ses parents, avec un chant pour ce moment.'], ['L’arrivée', 'Chez son mari, on danse l’ahidous n’tislit, la danse de la mariée.']],
    note: 'Les rites changent d’une vallée à l’autre et évoluent avec le temps.', lieux: ['ait-bouguemez'] },
  { id: 'vetements', photos: ['femmes-1', 'hommes-1'], legende: 'Tenues de fête d’un groupe des Aït Bouguemez', nom: 'Les vêtements', court: 'Drapé blanc, fibules en argent et djellaba de Bzou',
    texte: 'Les jours de fête, chaque détail compte : la couleur de la ceinture, les bijoux, le tissage de la laine.',
    titre: 'Les pièces à reconnaître',
    fiches: [['femmes-1', 'La tenue des femmes', 'Un drapé blanc, le lizar, une ceinture de laine aux couleurs de la tribu, un foulard et, en hiver, une cape en laine.'], ['hommes-1', 'La tenue des hommes', 'Une djellaba claire, un turban blanc, des babouches et parfois une sacoche brodée.'], ['fibule-1', 'Les bijoux', 'Deux fibules en argent tiennent le drapé, avec des colliers et des bracelets en argent ou en corail. Ici, une fibule de musée, Maroc ou Algérie.']],
    note: 'La djellaba de Bzou, dans la province d’Azilal, est tissée à la main en laine ou en coton. Une seule pièce demande des jours, parfois des semaines.', lieux: [] },
  { id: 'danses', photos: ['danse-1'], legende: 'Groupe des Aït Bouguemez', nom: 'Les danses', court: 'Boughanim, ahidous, ahwach',
    texte: 'Ici, on ne regarde pas la danse de loin : hommes et femmes chantent, frappent le bendir et avancent ensemble, pour un mariage, une moisson ou une fête religieuse.',
    titre: 'Trois danses, trois façons de faire la fête',
    etapes: [['Boughanim', 'La danse des Aït Bouguemez. Un musicien en caftan vert et bonnet pointu mène le groupe avec l’aghanim, une clarinette double en roseau.'], ['Ahidous', 'Hommes et femmes, épaule contre épaule, ondulent en cercle au rythme du bendir. Un poème court, l’izli, lance le chant.'], ['Ahwach', 'On le danse du côté de Demnate, la nuit et en plein air. Les hommes forment un arc, les femmes leur font face.']],
    lieux: ['ait-bouguemez', 'imi-n-ifri'] },
  { id: 'souks', photos: ['souk-1'], legende: 'Souk de Zaouiat Ahansal', nom: 'Les souks', court: 'Le rendez-vous de la semaine',
    texte: 'Une fois par semaine, on descend des villages pour acheter, vendre et prendre des nouvelles. C’est le meilleur moment pour rencontrer les habitants.',
    titre: 'Quand y aller',
    etapes: [['Dimanche', 'Tabant, dans la vallée des Aït Bouguemez.'], ['Lundi', 'Zaouiat Ahansal, au milieu des montagnes.']],
    lieux: ['ait-bouguemez', 'zaouiat-ahansal'] },
]

export const types = ['Tout', 'Nature', 'Patrimoine', 'Culture']
export const secteurs = [...new Set(lieux.map((l) => l.secteur))]
export const trouver = (id) => lieux.find((l) => l.id === id)

// Exemples fictifs, pour la démonstration
export const services = [
  ['Gîte familial', 'Chambres simples et repas du soir'],
  ['Guide local', 'Balade d’une demi-journée à pied'],
  ['Transport', 'Voiture avec chauffeur depuis Azilal'],
]
export const circuits = [
  { nom: 'Eau et montagne', etapes: ['cascades-ouzoud', 'bin-el-ouidane'] },
  { nom: 'Autour de Demnate', etapes: ['imi-n-ifri', 'iouaridene'] },
  { nom: 'Haut Atlas', etapes: ['ait-bouguemez', 'sidi-moussa', 'zaouiat-ahansal'] },
]
// Auteurs des photos (Wikimedia Commons). Les licences demandent de les citer.
const w = 'https://commons.wikimedia.org/wiki/File:'
export const credits = [
  ['Ouzoud (3 photos)', 'Jakub Hałun', 'CC BY 4.0', w + 'Ouzoud_Falls,_Morocco,_20250126_1218_7376.jpg'],
  ['Bin el Ouidane', 'Kasmii', 'CC BY-SA 4.0', w + 'Bin_el_Ouidane_lake_From_above-Morocco.jpg'],
  ['Imi n’Ifri', 'Lhoussine AIT TAYFST', 'CC0', w + 'Commune_Demnate_natural_bridge_called_imi_n_ifri.jpg'],
  ['Iouaridène', 'Abakhou', 'CC BY-SA 3.0', w + 'Iouaridene_dinausorus_tracks.jpg'],
  ['Vallée et grenier', 'İhsan Deniz Kılıçoğlu', 'CC BY-SA 3.0', w + 'View_over_Aït_Bouguemez.jpg'],
  ['Champs des Aït Bouguemez', 'Inkey', 'CC BY-SA 3.0', w + 'Paysage_Aït_Bouguemez_05.JPG'],
  ['Zaouiat Ahansal (2 photos)', 'Hamdinoure', 'CC BY-SA 4.0', w + 'Zaouiat_ahansal.jpg'],
  ['Imsfrane, la rivière', 'Moroccan Navigator', 'CC BY-SA 4.0', w + 'Cathedral_Imsfrane_Morocco.jpg'],
  ['Imsfrane, la route', 'Issam Zoli', 'CC BY-SA 4.0', w + 'The_cathedral_of_Imsfrane.jpg'],
  ['Taghia', 'Hamdinoure', 'CC BY-SA 4.0', w + 'Taghia_zaouiat_ahansal.jpg'],
  ['Mule et moutons', 'Mohamed Haddi', 'CC BY-SA 4.0', w + 'Mule_eating_grass_in_Ait_Bouguemez_valley.jpg'],
  ['Pêche à Bin el Ouidane', 'Fraser Cairns', 'CC BY 2.0', w + 'Bin_el_Ouidane_fishing.jpg'],
  ['Souk de Zaouiat Ahansal', 'WanderinGwyneth', 'CC BY-SA 4.0', w + 'Weekly_Market_Zawiya_Ahansal_Morocco_June_2019.jpg'],
  ['Danse et tenues des Aït Bouguemez', 'Dounia Benjelloun-Mezian', 'CC BY-SA 4.0', w + 'Ahidous_Ait_Bouguemez.png'],
  ['Henné', 'Brahim Faraji', 'CC BY-SA 4.0', w + 'Henna_Party_-_Moroccan_Wedding_-_Brahim_FARAJI.jpg'],
  ['Fibule', 'Daderot', 'CC0', w + 'Fibula_pendant,_Berber_peoples,_Morocco_or_Algeria,_20th_century,_silver,_glass,_enamel_-_Fernbank_Museum_of_Natural_History_-_DSC00059.JPG'],
]
