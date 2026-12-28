// Français / English / العربية. Chaque ligne : français | anglais | arabe.
(() => {
const T = `
Accueil|Home|الرئيسية
Particuliers|Homes|للأفراد
Entreprises|Businesses|للشركات
Espace|Area|فضاء
Réserver|Book|احجز
Cuisine : avant / après|Kitchen: before / after|المطبخ: قبل / بعد
Sols extérieurs : avant / après|Outdoor floors: before / after|الأرضيات الخارجية: قبل / بعد
Des exemples de résultats, en photos d’illustration.|Sample results, shown with stock photos.|أمثلة عن النتائج بصور توضيحية.
Nous écrire|Message us|راسلنا
Nettoyage de vitres en hauteur|Window cleaning at height|تنظيف الزجاج في الأماكن العالية
Claire Vitre Multi Services, une entreprise dynamique et innovante, se positionne comme un expert reconnu de la propreté, offrant des solutions personnalisées qui répondent aux exigences variées de ses clients.|Claire Vitre Multi Services is a dynamic, innovative company and a recognised cleaning expert, offering tailored solutions for its clients’ varied needs.|كلير فيتر متعددة الخدمات شركة ديناميكية ومبتكرة، خبيرة معترف بها في النظافة، تقدّم حلولاً مخصّصة تستجيب لمتطلبات زبائنها.
Dans un contexte de forte concurrence, notre affiliation stratégique au Groupe ABC Services représente un gage de solidité et de fiabilité.|In a highly competitive market, our strategic affiliation with the ABC Services Group is a guarantee of strength and reliability.|في ظلّ منافسة قوية، يمثّل انتماؤنا الاستراتيجي إلى مجموعة ABC Services ضمانًا للمتانة والثقة.
Le respect des normes internationales de nettoyage.|Compliance with international cleaning standards.|احترام المعايير الدولية للتنظيف.
Une écoute active des besoins spécifiques des entreprises en Côte d’Ivoire.|Active listening to the specific needs of businesses in Côte d’Ivoire.|إصغاء فعّال لحاجيات المؤسسات في كوت ديفوار.
Des produits et des méthodes respectueux de l’environnement et de la santé des occupants.|Products and methods that respect the environment and occupants’ health.|منتجات وأساليب تحترم البيئة وصحة المستعملين.
L’adoption de technologies modernes pour optimiser l’efficacité du nettoyage.|Modern technology to make cleaning more effective.|اعتماد تقنيات حديثة لتحسين فعالية التنظيف.
Assainir les espaces de travail pour favoriser la productivité et le bien-être des collaborateurs.|Keep workplaces healthy to support productivity and staff well-being.|تطهير فضاءات العمل لدعم الإنتاجية وراحة الموظفين.
Valoriser l’image de marque de nos clients à travers une propreté irréprochable de leurs locaux.|Enhance our clients’ brand image with spotless premises.|إبراز صورة زبائننا من خلال نظافة لا تشوبها شائبة.
Garantir une hygiène stricte conforme aux exigences sanitaires en vigueur.|Guarantee strict hygiene in line with current health requirements.|ضمان نظافة صارمة مطابقة للشروط الصحية المعمول بها.
Équipe en train de nettoyer un sol|Team cleaning a floor|فريق ينظّف أرضية
Cuisine professionnelle|Professional kitchen|مطبخ مهني
Bureaux|Offices|المكاتب
Sièges sociaux et plateaux de bureaux.|Head offices and office floors.|المقرات الاجتماعية وطوابق المكاتب.
Commerces|Shops|المحلات
Centres commerciaux et boutiques de luxe.|Shopping centres and luxury boutiques.|المراكز التجارية والمحلات الفاخرة.
Santé|Health|الصحة
Établissements de santé et cliniques.|Healthcare facilities and clinics.|المؤسسات الصحية والمصحات.
Hôtellerie|Hospitality|الفندقة
Hôtellerie et restauration.|Hotels and catering.|الفنادق والمطاعم.
Industrie|Industry|الصناعة
Secteur industriel et logistique.|Industrial and logistics sector.|القطاع الصناعي واللوجستي.
Entretien des espaces verts.|Care of green spaces.|العناية بالمساحات الخضراء.
Faites-nous confiance|Why trust us|ثقوا بنا
Équipes qualifiées|Qualified teams|فرق مؤهلة
Un personnel formé aux techniques spécifiques et doté d’équipements de protection (EPI).|Staff trained in specialist techniques and equipped with protective gear.|عمال مدرّبون على تقنيات خاصة ومجهّزون بمعدّات الوقاية.
Suivi de proximité|Close follow-up|متابعة عن قرب
Un contrôleur qualité dédié pour chaque site afin d’assurer un reporting régulier.|A dedicated quality controller for each site, with regular reporting.|مراقب جودة لكل موقع مع تقارير منتظمة.
Flexibilité|Flexibility|المرونة
Des interventions planifiées selon vos horaires pour ne pas perturber votre activité.|Work scheduled around your hours so your business is not disrupted.|تدخّلات حسب أوقاتكم دون تعطيل نشاطكم.
Assurance|Insurance|التأمين
Couverture RC professionnelle pour une tranquillité d’esprit totale.|Professional liability insurance for complete peace of mind.|تغطية المسؤولية المدنية المهنية لراحة بالكم.
Domaines d’intervention|Areas we work in|مجالات التدخّل
Date et heure souhaitées|Preferred date and time|التاريخ والوقت المطلوبان
Position ajoutée. Écrivez aussi votre quartier.|Location added. Please also type your area.|أُضيف الموقع. اكتب أيضًا اسم حيّك.
Nettoyage vapeur|Steam cleaning|التنظيف بالبخار
Canapés, matelas, véhicules, moteurs et cuisines.|Sofas, mattresses, vehicles, engines and kitchens.|الأرائك والمراتب والسيارات والمحركات والمطابخ.
Ponçage de parquet|Parquet sanding|صقل الأرضيات الخشبية
Remise à neuf des parquets.|Restoring wooden floors.|تجديد الأرضيات الخشبية.
Cristallisation du marbre|Marble crystallisation|تلميع وتبلور الرخام
Brillance et protection des sols en marbre.|Shine and protection for marble floors.|لمعان وحماية للأرضيات الرخامية.
Espaces verts|Gardens and lawns|المساحات الخضراء
Tonte du gazon, soin des fleurs et des plantes.|Lawn mowing, flower and plant care.|جزّ العشب والعناية بالأزهار والنباتات.
Hygiène et petite maintenance|Hygiene supplies and small repairs|مستلزمات النظافة والصيانة البسيطة
Consommables d’hygiène et petites réparations.|Hygiene supplies and minor repairs.|مستلزمات صحية وإصلاحات صغيرة.
Présentation|About us|التعريف
Nos valeurs|Our values|قيمنا
Nos missions|Our missions|مهامنا
Nos secteurs|Our sectors|قطاعاتنا
Vidéo d’illustration|Stock video|فيديو توضيحي
Précisez le service|Which service?|حدّد الخدمة
📍 Utiliser ma position|📍 Use my location|📍 استعمل موقعي
Recherche de votre position…|Finding your location…|جارٍ تحديد موقعك…
Position ajoutée à votre demande.|Location added to your request.|أُضيف موقعك إلى الطلب.
Localisation indisponible : écrivez votre quartier.|Location unavailable: type your area.|تعذّر تحديد الموقع: اكتب اسم حيّك.
Réservez votre|Book your|احجز
passage|visit|موعدك
Le devis est gratuit.|The quote is free.|عرض السعر مجاني.
Réserver ce service →|Book this service →|احجز هذه الخدمة ←
Pour qui ?|Who is it for?|لمن هذه الخدمات؟
Choisissez votre espace.|Choose your area.|اختر فضاءك.
Services particuliers|Home services|خدمات الأفراد
Services entreprises|Business services|خدمات الشركات
Voir l’espace Particuliers|See home services|اطّلع على خدمات الأفراد
Voir l’espace Entreprises|See business services|اطّلع على خدمات الشركات
Réserver par WhatsApp|Book via WhatsApp|احجز عبر واتساب
Téléphone|Phone|الهاتف
E-mail (facultatif)|E-mail (optional)|البريد الإلكتروني (اختياري)
Société (facultatif)|Company (optional)|الشركة (اختياري)
Réserver →|Book →|احجز ←
Réserver ou demander un devis|Book or request a quote|احجز أو اطلب عرض سعر
Heure souhaitée|Preferred time|الوقت المطلوب
Maisons, appartements et espaces privés.|Houses, flats and private spaces.|المنازل والشقق والفضاءات الخاصة.
Bureaux, commerces, restaurants et immeubles.|Offices, shops, restaurants and buildings.|المكاتب والمحلات والمطاعم والعمارات.
Exemples d'interventions proposées, en photos d'illustration.|Examples of the jobs we offer, shown with stock photos.|أمثلة عن الخدمات التي نقدّمها، بصور توضيحية.
Photo d'illustration|Stock photo|صورة توضيحية
Façade vitrée d'un immeuble|Glass façade of a building|واجهة زجاجية لعمارة
Dépoussiérage de panneaux solaires|Dusting solar panels|إزالة الغبار عن الألواح الشمسية
Entretien d'un salon|Living room care|العناية بقاعة الجلوس
Nettoyage d'un canapé|Cleaning a sofa|تنظيف أريكة
Moquette avant et après nettoyage|Carpet before and after cleaning|موكيت قبل التنظيف وبعده
Nettoyage d'une fenêtre|Cleaning a window|تنظيف نافذة
Intérieur d'un véhicule|Car interior|داخل سيارة
Image précédente|Previous image|الصورة السابقة
Image suivante|Next image|الصورة التالية
Nos services|Our services|خدماتنا
Nos réalisations|Our work|أعمالنا
À propos|About us|من نحن
Contact|Contact|اتصل بنا
Menu|Menu|القائمة
Principale|Main|الرئيسية
Claire Vitre Multi-Services — Nettoyage et entretien|Claire Vitre Multi-Services — Cleaning and maintenance|كليرفيتر — التنظيف والصيانة
Nous contacter — Claire Vitre Multi-Services|Contact us — Claire Vitre Multi-Services|اتصل بنا — كليرفيتر
À propos — Claire Vitre Multi-Services|About us — Claire Vitre Multi-Services|من نحن — كليرفيتر
✨ Devis gratuit|✨ Free quote|✨ تقدير مجاني
Tout ce qui doit|Everything that should|كل ما يجب أن
briller|shine|يلمع
, nous le nettoyons.|, we clean it.|، نحن ننظّفه.
Maisons, bureaux, restaurants, piscines, marbre, fauteuils, vitres et panneaux solaires : un seul contact pour tout remettre à neuf.|Homes, offices, restaurants, pools, marble, armchairs, windows and solar panels: one contact to make it all like new.|المنازل والمكاتب والمطاعم والمسابح والرخام والأرائك والزجاج والألواح الشمسية: جهة واحدة تعيد كل شيء كالجديد.
Demander un devis →|Request a quote →|اطلب تقديرًا ←
Voir les services|See our services|اطّلع على الخدمات
Choisissez un service : le formulaire se remplit tout seul.|Pick a service: the form fills itself in.|اختر خدمة: تُملأ الاستمارة تلقائيًا.
Plus de services|More services|خدمات أخرى
Demander ce service →|Request this service →|اطلب هذه الخدمة ←
Voir les détails →|See details →|عرض التفاصيل ←
Demander →|Request →|اطلب ←
Nos photos avant et après arrivent bientôt.|Our before and after photos are coming soon.|صور قبل وبعد قادمة قريبًا.
Photo à venir|Photo coming soon|الصورة قريبًا
Piscine : avant / après|Pool: before / after|مسبح: قبل / بعد
Façades : avant / après|Facades: before / after|الواجهات: قبل / بعد
Vitres : avant / après|Windows: before / after|زجاج: قبل / بعد
Fauteuils et canapés : avant / après|Armchairs and sofas: before / after|أرائك وكنبات: قبل / بعد
Marbre : avant / après|Marble: before / after|رخام: قبل / بعد
Tapis et moquettes : avant / après|Rugs and carpets: before / after|زرابي وموكيت: قبل / بعد
Panneaux solaires : avant / après|Solar panels: before / after|ألواح شمسية: قبل / بعد
Comment ça marche|How it works|كيف نعمل
Trois étapes simples.|Three simple steps.|ثلاث خطوات بسيطة.
Vous décrivez|You describe|تصف طلبك
Le service, le lieu et la date souhaitée.|The service, place and preferred date.|الخدمة والمكان والتاريخ المطلوب.
Nous convenons|We agree|نتّفق
Du prix et du rendez-vous sur WhatsApp.|On the price and appointment via WhatsApp.|على السعر والموعد عبر واتساب.
Nous nettoyons|We clean|ننظّف
Vous vérifiez le travail avec nous à la fin.|You check the work with us at the end.|تتحقّق من العمل معنا في النهاية.
Demander un devis|Request a quote|اطلب تقديرًا
Vous relisez le message dans WhatsApp avant de l'envoyer.|You review the message in WhatsApp before sending it.|تراجع الرسالة في واتساب قبل إرسالها.
Votre nom|Your name|اسمك
Service|Service|الخدمة
Choisir…|Choose…|اختر…
Quartier ou ville|Neighbourhood or city|الحي أو المدينة
Date souhaitée|Preferred date|التاريخ المطلوب
Détails|Details|التفاصيل
Surface, nombre de pièces, de panneaux, de fauteuils…|Area, number of rooms, panels, armchairs…|المساحة، عدد الغرف أو الألواح أو الأرائك…
Préparer le message WhatsApp|Prepare the WhatsApp message|جهّز رسالة واتساب
Questions fréquentes|Frequently asked questions|أسئلة شائعة
Le devis est-il payant ?|Is the quote free?|هل التقدير مدفوع؟
Non, le devis est gratuit.|Yes, the quote is free.|لا، التقدير مجاني.
Mon besoin n'est pas dans la liste|My need is not listed|طلبي غير موجود في القائمة
Choisissez « Autre » et décrivez-le.|Choose “Other” and describe it.|اختر «أخرى» وصِفه.
Que dois-je préciser ?|What should I mention?|ماذا يجب أن أذكر؟
La taille ou la quantité, l'accès à l'eau et, pour les panneaux solaires, la hauteur du toit.|Size or quantity, access to water and, for solar panels, the roof height.|الحجم أو الكمية، وتوفّر الماء، وارتفاع السطح للألواح الشمسية.
Maisons|Homes|المنازل
Maison|Home|منزل
Piscines|Pools|المسابح
Piscine|Pool|مسبح
Restaurants|Restaurants|المطاعم
Restaurant|Restaurant|مطعم
Fauteuils et canapés|Armchairs and sofas|الأرائك والكنبات
Vitres|Windows|الزجاج
Panneaux solaires|Solar panels|الألواح الشمسية
Bureaux|Offices|المكاتب
Marbre|Marble|الرخام
Vitres en hauteur|High-rise windows|زجاج المرتفعات
Après travaux|After building works|بعد أشغال البناء
Déménagement|Moving house|الانتقال
Après une fête|After a party|بعد الحفلات
Cuisine en profondeur|Deep kitchen clean|تنظيف المطبخ العميق
Salles de bain|Bathrooms|الحمّامات
Parties communes|Common areas|المساحات المشتركة
Commerces|Shops|المحلات
Locations de vacances|Holiday rentals|كراء العطل
Matelas, tapis et moquettes|Mattresses, rugs and carpets|المراتب والزرابي والموكيت
Intérieur de voiture|Car interiors|داخل السيارة
Terrasses et façades basses|Terraces and low façades|الأسطح والواجهات المنخفضة
Climatiseurs|Air conditioners|المكيّفات
Écoles et salles de prière|Schools and prayer rooms|المدارس وقاعات الصلاة
Abonnements|Subscriptions|الاشتراكات
Autre|Other|أخرى
Ménage courant, grand nettoyage, entretien et soin de la maison.|Regular cleaning, deep cleaning and home care.|تنظيف يومي وشامل والعناية بالمنزل.
Nettoyage du bassin, des parois et des abords.|Cleaning of the pool, walls and surroundings.|تنظيف الحوض والجوانب والمحيط.
Salles, cuisines, sols et sanitaires.|Dining rooms, kitchens, floors and toilets.|القاعات والمطابخ والأرضيات والمرافق الصحية.
Détachage et nettoyage des tissus et des assises.|Stain removal and cleaning of fabrics and seats.|إزالة البقع وتنظيف الأقمشة والمقاعد.
Fenêtres, baies vitrées et vitrines de commerce.|Windows, glass doors and shop fronts.|النوافذ والأبواب الزجاجية وواجهات المحلات.
Retrait de la poussière et des salissures.|Removal of dust and dirt.|إزالة الغبار والأوساخ.
Postes de travail, salles de réunion, sols et sanitaires.|Desks, meeting rooms, floors and toilets.|المكاتب وقاعات الاجتماع والأرضيات والمرافق.
Nettoyage et lustrage des sols, escaliers et plans en marbre.|Cleaning and polishing of marble floors, stairs and worktops.|تنظيف وتلميع أرضيات وسلالم وأسطح الرخام.
Vitres et façades difficiles d'accès, après étude du site.|Hard-to-reach windows and façades, after a site survey.|الزجاج والواجهات صعبة الوصول، بعد معاينة الموقع.
Poussière, traces de peinture et de ciment.|Dust, paint and cement marks.|الغبار وآثار الدهان والإسمنت.
Logement vide nettoyé à fond, avant ou après.|Empty home deep-cleaned, before or after.|تنظيف عميق للمسكن الفارغ قبل الانتقال أو بعده.
Salles, vaisselle et déchets.|Rooms, dishes and rubbish.|القاعات والأواني والفضلات.
Four, hotte et réfrigérateur.|Oven, hood and fridge.|الفرن وشفّاط المطبخ والثلاجة.
Calcaire, joints et moisissures.|Limescale, joints and mould.|الكلس والفواصل والعفن.
Cages d'escalier et halls d'immeubles.|Stairwells and building lobbies.|سلالم ومداخل العمارات.
Boutiques, salons de coiffure et cabinets.|Shops, hair salons and practices.|المتاجر وصالونات الحلاقة والعيادات.
Ménage et linge entre deux clients.|Cleaning and linen between guests.|التنظيف والغسيل بين الحرفاء.
Nettoyage en profondeur des textiles.|Deep cleaning of textiles.|تنظيف عميق للمنسوجات.
Sièges, moquettes et tableau de bord.|Seats, carpets and dashboard.|المقاعد والموكيت ولوحة القيادة.
Cours, terrasses et murs extérieurs.|Yards, terraces and outer walls.|الساحات والأسطح والجدران الخارجية.
Nettoyage des filtres.|Filter cleaning.|تنظيف المصافي.
Nettoyage régulier des salles.|Regular room cleaning.|تنظيف منتظم للقاعات.
Passage chaque semaine ou chaque mois : bureaux, piscines, panneaux.|Weekly or monthly visits: offices, pools, panels.|زيارات أسبوعية أو شهرية: مكاتب ومسابح وألواح.
Ce que nous faisons|What we do|ماذا نقوم به
À nous préciser|Tell us|أخبرنا بـ
Fermer|Close|إغلاق
Dépoussiérage et sols|Dusting and floors|إزالة الغبار وتنظيف الأرضيات
Cuisine et salle de bain|Kitchen and bathroom|المطبخ والحمّام
Chambres et salon|Bedrooms and living room|الغرف وقاعة الجلوس
Sortie des déchets|Taking out rubbish|إخراج الفضلات
La surface, le nombre de pièces et la fréquence souhaitée.|Area, number of rooms and how often.|المساحة وعدد الغرف ومدى التكرار.
Retrait des feuilles et débris|Removing leaves and debris|إزالة الأوراق والشوائب
Brossage des parois et de la ligne d'eau|Brushing walls and waterline|فرك الجوانب وخط الماء
Aspiration du fond|Vacuuming the floor|شفط القاع
Nettoyage des abords|Cleaning the surroundings|تنظيف المحيط
La taille du bassin et l'état de l'eau.|Pool size and water condition.|حجم المسبح وحالة الماء.
Salle, tables et chaises|Dining room, tables and chairs|القاعة والطاولات والكراسي
Sols et plans de travail de la cuisine|Kitchen floors and worktops|أرضيات وأسطح المطبخ
Sanitaires|Toilets|المرافق الصحية
Passage avant ou après le service|Visit before or after service hours|التدخّل قبل أوقات العمل أو بعدها
La surface et vos horaires d'ouverture.|Area and opening hours.|المساحة وأوقات العمل.
Aspiration|Vacuuming|الشفط
Traitement des taches|Stain treatment|معالجة البقع
Nettoyage adapté au tissu ou au cuir|Cleaning suited to fabric or leather|تنظيف مناسب للقماش أو الجلد
Le nombre de places, la matière et les taches à traiter.|Number of seats, material and stains.|عدد المقاعد ونوع المادة والبقع.
Faces intérieures et extérieures accessibles|Accessible inside and outside faces|الأوجه الداخلية والخارجية الممكن الوصول إليها
Cadres et rebords|Frames and sills|الإطارات والحواف
Finition sans traces|Streak-free finish|لمسة نهائية بلا آثار
Le nombre de fenêtres ou de vitrines et l'étage.|Number of windows and which floor.|عدد النوافذ أو الواجهات والطابق.
Retrait de la poussière et des fientes|Removing dust and droppings|إزالة الغبار وفضلات الطيور
Rinçage avec un matériel qui ne raye pas|Rinsing with non-scratch equipment|شطف بمعدّات لا تخدش
Contrôle visuel après nettoyage|Visual check after cleaning|معاينة بعد التنظيف
Le nombre de panneaux, la hauteur et l'accès au toit.|Number of panels, height and roof access.|عدد الألواح والارتفاع والوصول إلى السطح.
Postes de travail et surfaces|Desks and surfaces|المكاتب والأسطح
Salles de réunion|Meeting rooms|قاعات الاجتماع
Sols et sanitaires|Floors and toilets|الأرضيات والمرافق
Vidage des corbeilles|Emptying bins|إفراغ السلال
La surface, le nombre de postes et les horaires possibles.|Area, number of desks and possible hours.|المساحة وعدد المكاتب والأوقات الممكنة.
Nettoyage avec des produits non acides|Cleaning with acid-free products|تنظيف بمواد غير حمضية
Lustrage|Polishing|التلميع
La surface et l'état du marbre (taches, rayures, perte de brillance).|Area and marble condition (stains, scratches, dullness).|المساحة وحالة الرخام (بقع، خدوش، فقدان اللمعان).
Étude du site avant tout devis|Site survey before any quote|معاينة الموقع قبل أي تقدير
Choix du moyen d'accès et de la sécurité|Choosing access and safety equipment|اختيار وسيلة الوصول ومعدّات السلامة
Nettoyage des vitres et façades|Cleaning windows and façades|تنظيف الزجاج والواجهات
La hauteur, le nombre d'étages et des photos.|Height, number of floors and photos.|الارتفاع وعدد الطوابق وصور.
Évacuation des poussières|Dust removal|التخلّص من الغبار
Traces de peinture et de ciment|Paint and cement marks|آثار الدهان والإسمنت
Vitres, sols et surfaces|Windows, floors and surfaces|الزجاج والأرضيات والأسطح
La surface et le type de travaux réalisés.|Area and type of works.|المساحة ونوع الأشغال.
Placards et rangements vides|Empty cupboards and storage|الخزائن الفارغة
Sols et vitres|Floors and windows|الأرضيات والزجاج
La surface et la date du déménagement.|Area and moving date.|المساحة وتاريخ الانتقال.
Ramassage des déchets|Collecting rubbish|جمع الفضلات
Vaisselle|Dishes|غسل الأواني
Tables et sols|Tables and floors|الطاولات والأرضيات
Le lieu et le nombre d'invités.|Place and number of guests.|المكان وعدد الضيوف.
Four et plaques|Oven and hob|الفرن والموقد
Hotte|Extractor hood|شفّاط المطبخ
Réfrigérateur|Fridge|الثلاجة
Placards et crédence|Cupboards and splashback|الخزائن وجدار المطبخ
Les appareils à nettoyer.|Appliances to clean.|الأجهزة المطلوب تنظيفها.
Détartrage|Descaling|إزالة الكلس
Joints|Joints|الفواصل
Traitement des moisissures|Mould treatment|معالجة العفن
Robinetterie et miroirs|Taps and mirrors|الحنفيات والمرايا
Le nombre de salles de bain et leur état.|Number of bathrooms and their condition.|عدد الحمّامات وحالتها.
Escaliers et paliers|Stairs and landings|السلالم والبسطات
Hall d'entrée|Entrance hall|مدخل العمارة
Rampes et interrupteurs|Handrails and switches|الدرابزين ومفاتيح الكهرباء
Le nombre d'étages et la fréquence.|Number of floors and how often.|عدد الطوابق ومدى التكرار.
Sols et comptoirs|Floors and counters|الأرضيات والمناضد
Vitrine|Shop window|واجهة المحل
Le type de commerce, la surface et les horaires.|Type of shop, area and hours.|نوع المحل والمساحة والأوقات.
Ménage entre deux clients|Cleaning between guests|التنظيف بين الحرفاء
Changement et lavage du linge|Changing and washing linen|تغيير وغسل المفروشات
Signalement des dégâts constatés|Reporting any damage seen|الإبلاغ عن الأضرار
La taille du logement et le calendrier des arrivées.|Home size and arrival calendar.|حجم المسكن ومواعيد الوصول.
Aspiration en profondeur|Deep vacuuming|شفط عميق
Détachage|Stain removal|إزالة البقع
Nettoyage des fibres et séchage|Fibre cleaning and drying|تنظيف الألياف والتجفيف
Le nombre, les dimensions et les taches.|Number, sizes and stains.|العدد والقياسات والبقع.
Sièges et moquettes|Seats and carpets|المقاعد والموكيت
Tableau de bord et vitres intérieures|Dashboard and inside glass|لوحة القيادة والزجاج الداخلي
Le modèle du véhicule et l'état de l'intérieur.|Car model and interior condition.|نوع السيارة وحالتها من الداخل.
Retrait des mousses et salissures|Removing moss and dirt|إزالة الطحالب والأوساخ
Lavage sous pression adapté au support|Pressure washing suited to the surface|غسل بالضغط مناسب للسطح
Rinçage des abords|Rinsing the surroundings|شطف المحيط
La surface, le matériau et l'accès à l'eau.|Area, material and water access.|المساحة والمادة وتوفّر الماء.
Dépose et lavage des filtres|Removing and washing filters|فكّ وغسل المصافي
Nettoyage de la façade et des grilles|Cleaning the cover and grilles|تنظيف الغطاء والشبكات
Le nombre d'appareils et leur hauteur.|Number of units and their height.|عدد الأجهزة وارتفاعها.
Sols et tapis|Floors and rugs|الأرضيات والزرابي
Salles et mobilier|Rooms and furniture|القاعات والأثاث
La surface et les horaires où les salles sont libres.|Area and when rooms are free.|المساحة وأوقات شغور القاعات.
Passage chaque semaine ou chaque mois|Weekly or monthly visits|زيارة أسبوعية أو شهرية
Jour et heure convenus|Agreed day and time|يوم وساعة متّفق عليهما
Pour bureaux, piscines ou panneaux solaires|For offices, pools or solar panels|للمكاتب أو المسابح أو الألواح الشمسية
Le service voulu et la fréquence.|The service and how often.|الخدمة المطلوبة ومدى التكرار.
Nous|Contact|اتصل
contacter|us|بنا
Choisissez le moyen qui vous convient.|Choose what suits you.|اختر الوسيلة التي تناسبك.
Téléphone|Phone|الهاتف
Email|Email|البريد الإلكتروني
WhatsApp|WhatsApp|واتساب
Telegram|Telegram|تيليغرام
À renseigner|To be added|سيضاف لاحقًا
À|About|من
propos|us|نحن
Qui nous sommes et où nous allons.|Who we are and where we are going.|من نحن وإلى أين نسير.
L'entreprise|The company|المؤسسة
Claire Vitre Multi-Services propose le nettoyage et l'entretien de maisons, bureaux, restaurants, piscines, marbre, fauteuils, vitres (y compris en hauteur) et panneaux solaires, avec un devis gratuit.|Claire Vitre Multi-Services cleans and maintains homes, offices, restaurants, pools, marble, armchairs, windows (including high-rise) and solar panels, with a free quote.|تقدّم كليرفيتر خدمات تنظيف وصيانة المنازل والمكاتب والمطاعم والمسابح والرخام والأرائك والزجاج (بما في ذلك المرتفعات) والألواح الشمسية، مع تقدير مجاني.
Notre histoire|Our story|قصتنا
Tout a commencé avec un seau, une raclette et l'envie de travailler. Jeune et nouveau dans le métier, Zakaria a remarqué que beaucoup de familles et de commerçants manquaient de temps pour entretenir leurs espaces.|It all began with a bucket, a squeegee and the will to work. Young and new to the trade, Zakaria noticed that many families and shopkeepers lacked time to look after their spaces.|بدأ كل شيء بسطل وممسحة زجاج ورغبة في العمل. زكريا، الشاب الجديد في المهنة، لاحظ أن كثيرًا من العائلات والتجار لا يجدون وقتًا للعناية بفضاءاتهم.
Plutôt que d'attendre qu'on lui propose un emploi, il a choisi de créer le sien : Claire Vitre Multi-Services. Son idée est simple : arriver à l'heure, faire le travail avec soin et ne partir qu'une fois le client satisfait.|Rather than waiting for a job offer, he chose to create his own: Claire Vitre Multi-Services. His idea is simple: arrive on time, work with care and leave only once the client is satisfied.|بدل انتظار عرض عمل، اختار أن يصنع عمله بنفسه: كليرفيتر. فكرته بسيطة: الحضور في الموعد، وإتقان العمل، وعدم المغادرة قبل رضا الحريف.
L'aventure ne fait que commencer. Chaque nouveau client est une occasion d'apprendre, de progresser et, demain, de donner du travail à d'autres jeunes.|The adventure is only beginning. Every new client is a chance to learn, improve and, tomorrow, give work to other young people.|المغامرة في بدايتها. كل حريف جديد فرصة للتعلّم والتقدّم، وغدًا لتوفير العمل لشباب آخرين.
Nos ambitions|Our ambitions|طموحاتنا
La qualité d'abord|Quality first|الجودة أولًا
Un travail soigné, vérifié avec le client avant de partir.|Careful work, checked with the client before we leave.|عمل متقن نتحقّق منه مع الحريف قبل المغادرة.
Donner du travail|Creating jobs|توفير العمل
Former et employer d'autres jeunes à mesure que l'activité grandit.|Training and employing other young people as we grow.|تكوين وتشغيل شباب آخرين مع نمو النشاط.
Nettoyer responsable|Responsible cleaning|تنظيف مسؤول
Économiser l'eau et choisir des produits plus respectueux.|Saving water and choosing gentler products.|الاقتصاد في الماء واختيار مواد ألطف بالبيئة.
Plan d'accès|Find us|خريطة الوصول
Où nous trouver|Where we are|أين تجدنا
Adresse à renseigner.|Address to be added.|العنوان سيضاف لاحقًا.
Le nettoyage et l'entretien qui redonnent de l'éclat à vos espaces.|Cleaning and care that bring the shine back to your spaces.|تنظيف وعناية يعيدان البريق إلى فضاءاتكم.
Navigation|Navigation|التصفّح
Une surface à faire briller ?|Something to make shine?|هل لديك مكان تريده لامعًا؟
Décrivez-nous votre besoin, le devis est gratuit.|Tell us what you need, the quote is free.|صف لنا حاجتك، التقدير مجاني.
Nos partenaires|Our partners|شركاؤنا
Bientôt disponible|Coming soon|قريبًا
Claire Vitre Multi-Services. Tous droits réservés.|Claire Vitre Multi-Services. All rights reserved.|كليرفيتر. جميع الحقوق محفوظة.
Retour en haut ↑|Back to top ↑|العودة إلى الأعلى ↑
💬 Nous écrire|💬 Message us|💬 راسلنا
Assistante virtuelle|Virtual assistant|مساعدة افتراضية
Assistant Clairevitre|Clairevitre assistant|مساعدة كليرفيتر
Votre message|Your message|رسالتك
Écrivez votre message…|Type your message…|اكتب رسالتك…
Envoyer|Send|إرسال
Bonjour 👋 Je suis Claire, l'assistante virtuelle de Claire Vitre. Que puis-je faire pour vous ?|Hello 👋 I'm Claire, Clairevitre's virtual assistant. How can I help?|مرحبًا 👋 أنا كلير، المساعدة الافتراضية لكليرفيتر. كيف أساعدك؟
🧽 Demander un devis|🧽 Request a quote|🧽 طلب تقدير
📋 Vos services|📋 Your services|📋 خدماتكم
📞 Vous contacter|📞 Contact you|📞 الاتصال بكم
Avec plaisir ! Pour quel service ?|With pleasure! Which service?|بكل سرور! أي خدمة؟
Dans quel quartier ou quelle ville ?|Which neighbourhood or city?|في أي حي أو مدينة؟
Merci. Donnez-moi quelques détails : surface, quantité, date souhaitée…|Thanks. Give me some details: area, quantity, preferred date…|شكرًا. أعطني بعض التفاصيل: المساحة، الكمية، التاريخ…
Voici votre demande :|Here is your request:|هذا طلبك:
Bonjour, je souhaite un devis.|Hello, I would like a quote.|مرحبًا، أريد تقديرًا.
Lieu|Place|المكان
✅ Envoyer sur WhatsApp|✅ Send on WhatsApp|✅ الإرسال عبر واتساب
↺ Recommencer|↺ Start again|↺ البدء من جديد
Nous nettoyons les maisons, bureaux, restaurants, piscines, marbre, fauteuils et canapés, vitres (y compris en hauteur) et panneaux solaires, et bien plus : après travaux, déménagement, matelas et tapis, voiture, abonnements…|We clean homes, offices, restaurants, pools, marble, sofas, windows (including high-rise), solar panels and more: after works, moving, mattresses and rugs, cars, subscriptions…|ننظّف المنازل والمكاتب والمطاعم والمسابح والرخام والأرائك والزجاج (حتى المرتفع) والألواح الشمسية وغيرها: بعد الأشغال، الانتقال، المراتب والزرابي، السيارات، الاشتراكات…
Toutes nos coordonnées sont sur la page Contact.|All our details are on the Contact page.|كل بيانات الاتصال في صفحة «اتصل بنا».
Ouvrir la page Contact|Open the Contact page|فتح صفحة الاتصال
Le prix dépend du travail à faire. Le devis est gratuit.|The price depends on the work. The quote is free.|السعر حسب العمل المطلوب. التقدير مجاني.
Bonjour ! Comment puis-je vous aider ?|Hello! How can I help you?|مرحبًا! كيف أساعدك؟
Je n'ai pas la réponse à cette question. Voici ce que je peux faire :|I don't have an answer to that. Here is what I can do:|ليس لدي جواب على هذا السؤال. إليك ما يمكنني فعله:
`;
const norme = s => s.replace(/’/g, "'").replace(/\s+/g, " ").trim();
const dico = new Map(T.trim().split("\n").map(l => { const [fr, en, ar] = l.split("|"); return [norme(fr), { en, ar }]; }));

let langue = "fr";
try { langue = localStorage.getItem("langue") || "fr"; } catch (e) {}
const origines = new WeakMap();

function traduire(texte) {
  if (langue === "fr") return texte;
  const trouve = dico.get(norme(texte));
  if (trouve) return texte.match(/^\s*/)[0] + trouve[langue] + texte.match(/\s*$/)[0];
  if (texte.includes("\n")) return texte.split("\n").map(traduire).join("\n");
  const paire = texte.match(/^(.+?) : (.+)$/);
  return paire && dico.has(norme(paire[1])) ? `${traduire(paire[1])}: ${traduire(paire[2])}` : texte;
}
function texteDe(n) {
  if (!origines.has(n)) origines.set(n, n.nodeValue);
  const t = traduire(origines.get(n));
  if (n.nodeValue !== t) n.nodeValue = t;
}
function attributs(el) {
  ["placeholder", "aria-label", "title"].forEach(a => {
    if (!el.hasAttribute(a)) return;
    const cle = "data-fr-" + a;
    if (!el.hasAttribute(cle)) el.setAttribute(cle, el.getAttribute(a));
    el.setAttribute(a, traduire(el.getAttribute(cle)));
  });
}
function parcourir(racine) {
  if (racine.nodeType === 3) return texteDe(racine);
  if (racine.nodeType !== 1 || /^(SCRIPT|STYLE|svg)$/.test(racine.tagName) || racine.closest(".langues")) return;
  if (racine.tagName === "OPTION" && !racine.hasAttribute("value")) racine.value = racine.textContent;
  attributs(racine);
  racine.childNodes.forEach(parcourir);
}

const titre = document.title;
const choix = document.createElement("div");
choix.className = "langues";
[["fr", "FR"], ["en", "EN"], ["ar", "ع"]].forEach(([code, nom]) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = nom; b.lang = code; b.dataset.code = code;
  b.onclick = () => { langue = code; try { localStorage.setItem("langue", code); } catch (e) {} appliquer(); };
  choix.appendChild(b);
});
document.querySelector(".barre .burger").before(choix);

function appliquer() {
  document.documentElement.lang = langue;
  document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
  document.title = traduire(titre);
  choix.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.code === langue));
  parcourir(document.body);
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(parcourir))).observe(document.body, { childList: true, subtree: true });
appliquer();
})();
