/* ================= i18n ================= */
const STR={
fr:{tag:"Ton tour, sans attendre.",nav_client:"Client",nav_barber:"Barbier",nav_screen:"Écran salon",nav_demo:"Démo",
live:"Synchronisé en direct",local:"Hors ligne (cet appareil)",connecting:"Connexion…",
open:"Ouvert",paused:"File en pause",waiting:"en attente",wait_est:"attente estimée",min:"min",
hero_t:"Ta coupe, sans faire la queue.",hero_p:"Prends ton ticket depuis chez toi et viens juste à temps.",
s1:"Prends ton ticket à distance",s2:"Suis ta place en direct",s3:"On te prévient avant ton tour",
services:"Services et prix",join_t:"Prendre mon ticket",name:"Ton prénom",name_ph:"ex. Youssef",phone:"Téléphone (optionnel)",
join_btn:"Rejoindre la file",need_name:"Écris ton prénom pour prendre un ticket.",need_svc:"Choisis un service.",
paused_msg:"Le salon a mis la file en pause. Réessaie dans quelques minutes.",
your_no:"Ton numéro",ahead:"devant toi",eta_in:"ton tour dans",
st_wait:"Tu es dans la file",st_wait_p:"Reste tranquille chez toi. On te prévient.",
st_soon:"Ton tour approche",st_soon_p:"Prends la route maintenant.",
st_next:"Tu es le prochain",st_next_p:"Personne n'attend devant toi. Le prochain fauteuil libre est pour toi.",
st_called:"C'est ton tour !",st_called_p:"C'est ton tour : {c}.",
st_chair:"Coupe en cours",st_chair_p:"{c}. Bonne coupe !",
st_done:"Merci et à bientôt",st_done_p:"Ta coupe est terminée. Montant : {p}.",
st_noshow:"Ticket expiré",st_noshow_p:"Tu n'étais pas là quand on t'a appelé.",
tr1:"Dans la file",tr2:"Bientôt",tr3:"Appelé",tr4:"Au fauteuil",
on_way:"Je suis en route",on_way_ok:"Le barbier sait que tu arrives",cancel:"Annuler mon ticket",cancel_sure:"Oui, annuler",
new_ticket:"Prendre un nouveau ticket",details:"Mon ticket",service:"Service",price:"Prix",joined:"Pris à",chair:"Fauteuil",
alerts:"Alertes",alerts_on:"Notifications du téléphone activées",alerts_app:"Alertes dans l'app et son activés",alerts_off:"Active les alertes pour être prévenu",
enable:"Activer les alertes",test:"Tester",warn_me:"Me prévenir quand il reste",history:"Historique",nohist:"Aucune alerte pour l'instant.",
n_soon_t:"Ton tour approche",n_soon_b:"Plus que {n} devant toi, environ {m} min. Prends la route.",
n_next_t:"Tu es le prochain",n_next_b:"Rejoins le salon maintenant.",
n_called_t:"C'est ton tour !",n_called_b:"{c} t'attend.",
n_test_t:"Test réussi",n_test_b:"Les alertes fonctionnent. Tu seras prévenu à temps.",
coming:"J'arrive",
b_title:"Tableau de bord",b_chairs:"Fauteuils",b_free:"Libre",b_call:"Appeler le suivant",b_start:"Client installé",b_finish:"Terminer",
b_finish_next:"Terminer et suivant",b_absent:"Absent",b_called_since:"appelé il y a {m} min",b_since:"{m} / ~{d} min",
b_queue:"File d'attente",b_empty:"Personne dans la file. Les tickets pris dans l'appli apparaissent ici en direct.",
b_add:"Ajouter un client",b_walkin:"Sur place",b_phone:"Par téléphone",b_app:"Appli",b_onway:"En route",
b_pause:"Mettre en pause",b_resume:"Reprendre la file",b_served:"Servis aujourd'hui",b_rev:"Chiffre du jour",b_avg:"Durée moyenne",b_noshow:"Absents",
b_settings:"Réglages",b_shopname:"Nom du salon",b_nchairs:"Fauteuils actifs",b_examples:"Remplir avec des exemples",b_newday:"Nouvelle journée",
b_newday_sure:"Confirmer : vider la file",b_add_btn:"Ajouter à la file",b_waited:"attend depuis {m} min",b_next_free:"Prochain créneau libre",
b_toast_new:"Nouveau ticket : #{n} {name}",b_toast_way:"#{n} {name} est en route",b_toast_cancel:"#{n} {name} a annulé",
b_up:"Monter dans la file",b_remove:"Retirer",b_save:"Enregistrer",saved:"Enregistré",readonly:"Lecture seule : tu ne peux pas modifier cette file.",
tv_now:"Maintenant",tv_next:"Ensuite",tv_waiting:"en attente",tv_cta:"Pas envie d'attendre ici ?",tv_cta2:"Prends ton ticket sur NOBTK et reviens à l'heure.",tv_new:"Nouveau client : attente ≈ {m} min",
demo_cap1:"Téléphone du client",demo_cap2:"Le barbier, en direct",dh:"DH",
mins_ago:"il y a {m} min",now:"maintenant"},
ar:{tag:"نوبتك، بلا ما تسنى.",nav_client:"الزبون",nav_barber:"الحلاق",nav_screen:"شاشة الصالون",nav_demo:"عرض",
live:"متزامن مباشرة",local:"عرض على هاد الجهاز",connecting:"كيتصل…",
open:"مفتوح",paused:"الصف موقوف",waiting:"كيتسناو",wait_est:"وقت الانتظار",min:"دقيقة",
hero_t:"حلاقتك، بلا صف.",hero_p:"خود نوبتك من الدار و اجي فالوقت ديالك.",
s1:"خود نوبتك من بعيد",s2:"تبع بلاصتك مباشرة",s3:"غادي نعلموك قبل نوبتك",
services:"الخدمات و الأثمنة",join_t:"خود نوبتك",name:"سميتك",name_ph:"مثلا يوسف",phone:"التيليفون (اختياري)",
join_btn:"دخل للصف",need_name:"كتب سميتك باش تاخد النوبة.",need_svc:"ختار الخدمة.",
paused_msg:"الصالون وقف الصف. عاود من بعد شوية.",
your_no:"النمرة ديالك",ahead:"قدامك",eta_in:"نوبتك من بعد",
st_wait:"راك فالصف",st_wait_p:"بقا مرتاح فالدار. غادي نعلموك.",
st_soon:"نوبتك قربات",st_soon_p:"بدا تجي دابا.",
st_next:"نتا اللي من بعد",st_next_p:"حتى واحد ما كيتسنى قدامك. أول كرسي يخوا ديالك.",
st_called:"وصلات نوبتك!",st_called_p:"نوبتك: {c}.",
st_chair:"الحلاقة خدامة",st_chair_p:"{c}. بالصحة!",
st_done:"بالصحة و نتلاقاو",st_done_p:"سالات الحلاقة ديالك. الثمن: {p}.",
st_noshow:"النوبة سالات",st_noshow_p:"ما كنتيش حاضر ملي عيطو عليك.",
tr1:"فالصف",tr2:"قريب",tr3:"عيطو عليك",tr4:"فالكرسي",
on_way:"أنا جاي فالطريق",on_way_ok:"الحلاق عارف بلي جاي",cancel:"لغي النوبة",cancel_sure:"إيه، لغي",
new_ticket:"خود نوبة جديدة",details:"النوبة ديالي",service:"الخدمة",price:"الثمن",joined:"خديتيها مع",chair:"كرسي",
alerts:"التنبيهات",alerts_on:"تنبيهات التيليفون مفعلة",alerts_app:"التنبيهات فالتطبيق و الصوت مفعلين",alerts_off:"فعل التنبيهات باش نعلموك",
enable:"فعل التنبيهات",test:"جرب",warn_me:"علمني ملي يبقا",history:"السجل",nohist:"حتى تنبيه ما زال.",
n_soon_t:"نوبتك قربات",n_soon_b:"باقي {n} قدامك، تقريبا {m} دقيقة. بدا تجي.",
n_next_t:"نتا اللي من بعد",n_next_b:"اجي للصالون دابا.",
n_called_t:"وصلات نوبتك!",n_called_b:"{c} كيتسناك.",
n_test_t:"التجربة نجحات",n_test_b:"التنبيهات خدامة. غادي نعلموك فالوقت.",
coming:"جاي",
b_title:"لوحة التحكم",b_chairs:"الكراسي",b_free:"خاوي",b_call:"عيط للي من بعد",b_start:"بدا الحلاقة",b_finish:"سالا",
b_finish_next:"سالا و اللي من بعد",b_absent:"ما جاش",b_called_since:"تعيط عليه هادي {m} دقيقة",b_since:"{m} / ~{d} دقيقة",
b_queue:"الصف",b_empty:"حتى واحد ما كيتسنى. النوبات اللي كتاخد من التطبيق كتبان هنا مباشرة.",
b_add:"زيد زبون",b_walkin:"فالصالون",b_phone:"بالتيليفون",b_app:"التطبيق",b_onway:"فالطريق",
b_pause:"وقف الصف",b_resume:"رجع الصف",b_served:"تحلقو اليوم",b_rev:"مدخول اليوم",b_avg:"المدة المتوسطة",b_noshow:"ما جاوش",
b_settings:"الإعدادات",b_shopname:"سمية الصالون",b_nchairs:"الكراسي الخدامين",b_examples:"زيد زبناء تجريبيين",b_newday:"نهار جديد",
b_newday_sure:"أكد: خوي الصف",b_add_btn:"زيد للصف",b_waited:"كيتسنى هادي {m} دقيقة",b_next_free:"أقرب وقت خاوي",
b_toast_new:"نوبة جديدة: #{n} {name}",b_toast_way:"#{n} {name} جاي فالطريق",b_toast_cancel:"#{n} {name} لغا النوبة",
b_up:"طلعو فالصف",b_remove:"حيد",b_save:"سجل",saved:"تسجل",readonly:"قراءة فقط: ما تقدرش تبدل هاد الصف.",
tv_now:"دابا",tv_next:"من بعد",tv_waiting:"كيتسناو",tv_cta:"ما بغيتيش تسنى هنا؟",tv_cta2:"خود نوبتك على NOBTK و رجع فالوقت.",tv_new:"زبون جديد: الانتظار ≈ {m} دقيقة",
demo_cap1:"تيليفون الزبون",demo_cap2:"الحلاق، مباشرة",dh:"درهم",
mins_ago:"هادي {m} دقيقة",now:"دابا"}
};

Object.assign(STR.fr,{join_denied:"Impossible de prendre un ticket : tu en as déjà un, la file vient de fermer, ou ton numéro est bloqué après des absences. Réessaie dans une minute ou appelle le salon.",join_net:"Pas de connexion. Réessaie.",pin_none:"Ce salon n'a pas encore de nouveau code. Demande-le à NOBTK sur WhatsApp.",pin_many:"Trop d'essais. Attends quelques minutes.",pin_net:"Pas de connexion. Réessaie.",consent:"J'accepte que le salon et NOBTK gardent mon prénom et mon numéro pour gérer mon tour.",consent_more:"En savoir plus",need_consent:"Coche la case pour accepter : sans ça, on ne peut pas te donner de ticket.",su_up:"Formule supérieure",su_plan1:"Ta formule Solo couvre 1 fauteuil.",su_plan:"Ta formule couvre {n} fauteuils.",su_plan_a:"Ajouter des fauteuils",su_wa:"Salam NOBTK, je veux ajouter des fauteuils pour mon salon {s}.",sub_exp_t:"Ton abonnement NOBTK est terminé",sub_exp:"Tes clients ne peuvent plus prendre de ticket. Contacte NOBTK pour le renouveler : tout revient tout de suite.",sub_late_t:"Paiement en retard",sub_late:"Tes clients peuvent encore prendre des tickets pendant {d} jours. Contacte NOBTK pour payer.",sub_late1:"Tes clients peuvent encore prendre des tickets aujourd'hui seulement. Contacte NOBTK pour payer.",sub_trial_t:"Ton essai gratuit se termine le {d}",sub_soon_t:"Ton prochain paiement est le {d}",sub_soon:"Pour continuer sans coupure, contacte NOBTK.",sub_btn:"Contacter NOBTK sur WhatsApp",sub_wa:"Salam NOBTK, je veux payer mon abonnement pour le salon {s}.",pin_shop:"Identifiant du salon",pin_code:"Code du salon",shop_off:"Ce salon n'utilise pas NOBTK en ce moment.",shop_missing:"Salon introuvable. Vérifie le lien ou scanne le QR code du salon.",pro_t:"Vous êtes barbier ?",pro_p:"Inscrivez votre salon sur NOBTK : 2 mois gratuits.",here_btn:"Je suis au salon",here_ok:"Le barbier sait que tu es au salon",prio_note:"Priorité aux clients présents au salon : en arrivant, appuie sur « Je suis au salon ».",n_bump_t:"Ton tour est passé à un client présent",n_bump_b:"Tu n'étais pas au salon à temps. Tu restes en tête : présente-toi et appuie sur « Je suis au salon ».",lq_here:"au salon",b_here:"Arrivé",b_not_here:"pas encore là",b_toast_bump:"#{n} {name} n'est pas là : #{m}, présent au salon, passe avant",travel_q:"Tu es à combien de minutes du salon ?",travel_0:"Déjà au salon",travel_lbl:"Temps pour venir au salon",travel_note:"On te prévient environ {m} min avant ton tour.",travel_note0:"Tu es au salon : on te prévient quand tu es parmi les prochains.",travel_far:"Le salon est presque libre. Pars maintenant pour arriver à temps.",b_travel_at:"à {m} min",b_arrive:"arrive ~{t}",lq_chair:"Au fauteuil",lq_t:"La file en direct",lq_live:"En direct",lq_you:"toi",lq_first:"er",lq_nth:"e",lq_empty:"Personne en attente pour l'instant.",pin_t:"Espace barbier",pin_p:"Entre le code du salon pour ouvrir le tableau de bord.",pin_btn:"Ouvrir",pin_bad:"Code incorrect.",phone_req:"Téléphone",need_phone:"Écris un numéro marocain valide (06 ou 07…).",already:"Ce numéro a déjà un ticket en cours.",
st_called_p:"C'est ton tour : {c}.",tr3:"Ton tour",tr4:"Terminé",
grace_left:"Temps pour te présenter",grace_inline:"Il te reste {m} min pour te présenter.",grace_over_client:"Le délai est passé : un client présent au salon peut passer avant toi.",
cant_come:"Je ne peux pas venir",n_called_b:"{c} t'attend. Tu as {g} min pour te présenter.",
n_noshow_t:"Tour manqué",st_noshow_p:"Tu n'étais pas là à ton tour.",n_delay_t:"Tour décalé",st_delayed_p:"Tu n'étais pas là à ton tour : le barbier t'a décalé de 2 places. C'est ta dernière chance.",
strike_1:"Avertissement : 1 absence sur 3.",strike_2:"Dernier avertissement : 2 absences sur 3. À la prochaine, réservation bloquée {d} jours.",
strike_block:"3 absences : réservation en ligne bloquée jusqu'au {d}.",cancel_free:"Annuler ton ticket ne compte jamais comme absence.",
blocked_msg:"Ce numéro est bloqué jusqu'au {d} après 3 absences. Tu peux toujours venir directement au salon.",
policy_short:"Quand c'est ton tour, tu as {g} min pour te présenter. Annuler est gratuit, mais 3 absences bloquent la réservation {d} jours. Priorité aux clients présents au salon.",
b_done:"Terminé",wa_btn:"Prévenir sur WhatsApp",wa_sent:"Prévenu",wa_soon:"Salam {name}, ton tour arrive dans environ {m} min chez {s}. Ton numéro : {n}. À tout de suite !",wa_now:"Salam {name}, c'est ton tour chez {s} ({c}). Viens maintenant, tu as {g} min. Ton numéro : {n}.",closed_now:"Le salon est fermé. Ouverture {d} à {h}.",closed_d_today:"aujourd'hui",closed_d_tom:"demain",closed_d_day:"{d}",closed_short:"Fermé · ouvre {d} à {h}",full_day:"La file est complète pour aujourd'hui : le salon ferme à {h}. Reviens demain.",full_short:"Complet pour aujourd'hui",
grace_once:"Pas d'avertissement cette fois, mais la prochaine absence comptera, même sans alerte.",b_grace_used:"Premier oubli de N°{n} : pas d'avertissement, le prochain comptera.",
bp_pause:"Pause",bp_resume:"Reprendre",bp_on:"En pause",bp_chip:"en pause",
ren_t:"Changer le nom",ren_ok:"Enregistrer",ren_cancel:"Annuler",ren_btn:"Modifier le nom",su_t:"Bienvenue sur NOBTK",su_q:"Combien de coiffeurs travaillent dans ton salon ?",su_solo:"Juste moi",su_solo_s:"Tu travailles seul",su_n:"{n} coiffeurs",su_names:"Comment ils s'appellent ?",su_names_h:"Les clients pourront choisir leur coiffeur, et tu verras les coupes de chacun.",su_name_ph:"Prénom du coiffeur {i}",su_go:"C'est parti",su_back:"Retour",su_need:"Écris le prénom de chaque coiffeur.",
team_t:"Mon équipe",team_solo:"Tu travailles seul.",team_edit:"Modifier l'équipe",
wk_t:"Qui travaille aujourd'hui ?",wk_h:"Décoche ceux qui sont absents : les clients ne pourront plus les choisir aujourd'hui.",wk_ok:"C'est bon",wk_need:"Au moins un coiffeur doit travailler.",wk_edit:"Qui travaille aujourd'hui",off_today:"Absent aujourd'hui",off_moved:"{b} est absent aujourd'hui : tu passes avec le premier coiffeur libre.",
pb_t:"Par coiffeur",pb_today:"Aujourd'hui",pb_week:"7 derniers jours",pb_cuts:"{n} coupes",pb_cut1:"{n} coupe",wk_solo:"7 derniers jours : {n} coupes · {r}",wk_solo1:"7 derniers jours : {n} coupe · {r}",anon:"Client",b_plus1:"+1 sur place",b_plus1_h:"Un client sans nom, ajouté en un geste.",b_plus1_ok:"N°{n} ajouté",pref_t:"Ton coiffeur",pref_any:"Le premier libre",pref_any_s:"le plus rapide",b_pref:"Coiffeur",b_pref_chip:"→ {b}",with_b:"avec {b}",
b_barbers:"Coiffeurs (un par fauteuil)",b_barbers_h:"Les clients pourront choisir leur coiffeur.",b_svcs:"Services et prix",b_svc_name:"Service",b_svc_price:"Prix",b_svc_min:"Durée",b_svc_add:"+ Ajouter un service",b_svc_real:"réel aujourd'hui : {m} min",b_hours:"Horaires",b_closed:"Fermé",
days7:"Lundi,Mardi,Mercredi,Jeudi,Vendredi,Samedi,Dimanche",today_h:"Aujourd'hui {a} – {b}",today_closed:"Fermé aujourd'hui",
net_off:"Pas de connexion",net_off_p:"Tes actions sont gardées sur ce téléphone et partiront dès que le réseau revient.",net_wait:"{n} action(s) en attente",net_back:"Connexion revenue : tout est envoyé",
b_rev_hide:"Masquer le chiffre sur cet écran",b_rev_noonline:"Ne pas enregistrer le chiffre en ligne",b_rev_noonline_h:"Le total de la journée n'est plus gardé dans les résumés.",b_rev_show:"Afficher",
b_noblame:"Pas d'avertissement pour N°{n} : son alerte n'a peut-être pas été reçue.",st_noshow_nob:"Pas d'avertissement cette fois : ton alerte n'a peut-être pas fonctionné. Active les alertes pour la prochaine fois.",
share_t:"Fais venir tes clients",share_p:"Envoie le lien de ton salon. Tes clients prennent leur tour sans t'appeler.",share_wa:"WhatsApp",share_copy:"Copier le lien",share_more:"Partager…",share_copied:"Lien copié : colle-le dans ta bio Instagram ou ta story.",share_msg:"Prends ton tour chez {s} sans attendre :",
ph_more:"+ Ajouter ta photo (facultatif)",auto_day:"Nouvelle journée : la file d'hier est rangée.",chg_shop:"Changer de salon",ph_t:"Ta photo (optionnel)",ph_h:"Pour que ton barbier te reconnaisse quand c'est ton tour.",ph_add:"Ajouter une photo",ph_chg:"Changer",ph_del:"Retirer",photo_err:"Cette photo n'a pas pu être lue. Essaie une autre.",b_photo:"Photo du salon",b_photo_h:"Tes clients la voient dans la liste des salons et sur leur ticket.",b_photo_add:"Choisir une photo",b_photo_saved:"Photo enregistrée",ios_t:"Installe NOBTK sur ton iPhone",ios_c:"Sur iPhone, les alertes n'arrivent que si NOBTK est ajouté à l'écran d'accueil (iOS 16.4 ou plus récent). Sinon, garde cette page ouverte.",ios_b:"Ajoute NOBTK à l'écran d'accueil : il s'ouvre comme une appli, et l'écran reste allumé.",ios_1:"Touche le bouton Partager {i} en bas de Safari",ios_2:"Choisis « Sur l'écran d'accueil »",ios_3:"Touche « Ajouter », puis ouvre NOBTK depuis l'icône",ios_4:"Dans l'appli, active les alertes",fin_sub:"{c} · N°{n} {name}",fin_next:"Ensuite : N°{n}",fin_nonext:"Personne après",undo_msg:"N°{n} {name} terminé",undo:"Annuler",undone:"Annulé : N°{n} est revenu chez {c}",remote_t:"Bouton Terminé à distance",remote_h:"Un petit bouton Bluetooth (télécommande selfie) ou le bouton volume + du téléphone tape Terminé pour le fauteuil choisi. Volume − annule. Sur ordinateur : touches 1 à 4.",remote_off:"Non",remote_h_ios:"Sur iPhone, le bouton volume ne peut pas être utilisé. Prends une petite télécommande Bluetooth de type « page turner » ou « télécommande de présentation » (elle envoie Entrée ou les flèches) : elle tape Terminé, la flèche gauche annule.",b_auto:"Le prochain client passe ici automatiquement.",b_fill:"Placer le suivant",b_grace_left:"arrivée {t}",
b_notcome:"Pas venu ?",b_delay:"Décaler de 2 places",b_absent_confirm:"Absent",b_delayed_chip:"Décalé",b_strike_chip:"{s}/3 absences",
b_abs_t:"Absences clients",b_rule:"Le client a {g} min pour se présenter. Pas venu : décale-le une fois de 2 places, ou marque-le absent. 1re absence = avertissement, 2e = dernier avertissement, 3e = réservation en ligne bloquée {d} jours. Il peut toujours venir sur place. Priorité aux clients présents : si le client n'est pas là à la fin du délai et qu'un autre attend au salon, celui-ci passe automatiquement.",
b_abs_none:"Aucune absence pour l'instant. Les clients marqués absents apparaissent ici.",b_blocked:"Bloqué",b_until:"jusqu'au {d}",b_forgive:"Pardonner",
lv_chair:"Au fauteuil",lv_wait:"En attente",lv_you:"Ta place",b_grace:"Délai pour se présenter",b_blockdays:"Blocage après 3 absences",days:"j",phone:"Téléphone (optionnel)"});
Object.assign(STR.ar,{join_denied:"ما يمكنش تاخد تيكي: عندك ديجا واحد، ولا الصف تسد دابا، ولا الرقم ديالك محبوس على قبل الغياب. عاود من بعد دقيقة ولا عيط للصالون.",join_net:"ما كاينش الاتصال. عاود.",pin_none:"هاد الصالون مازال ما عندوش الكود الجديد. طلبو من NOBTK فالواتساب.",pin_many:"بزاف ديال المحاولات. تسنى شي دقايق.",pin_net:"ما كاينش الاتصال. عاود.",consent:"كنقبل الصالون و NOBTK يحتافظو بسميتي ونمرتي باش ينظمو النوبة ديالي.",consent_more:"عرف كتر",need_consent:"دير علامة فالمربع باش توافق، بلا بيها ما نقدروش نعطيوك نوبة.",su_up:"اشتراك أكبر",su_plan1:"الاشتراك Solo ديالك فيه كرسي واحد.",su_plan:"الاشتراك ديالك فيه {n} كراسي.",su_plan_a:"زيد كراسي",su_wa:"السلام NOBTK، بغيت نزيد كراسي فالصالون ديالي {s}.",sub_exp_t:"الاشتراك ديالك فـ NOBTK سالا",sub_exp:"الكليان ما بقاوش يقدرو ياخدو نوبة. تواصل مع NOBTK باش تجدد، وكلشي يرجع دغيا.",sub_late_t:"الخلاص تعطل",sub_late:"الكليان باقي يقدرو ياخدو نوبة {d} يام. تواصل مع NOBTK باش تخلص.",sub_late1:"الكليان يقدرو ياخدو نوبة غير اليوم. تواصل مع NOBTK باش تخلص.",sub_trial_t:"التجربة الفابور ديالك كتسالا نهار {d}",sub_soon_t:"الخلاص الجاي نهار {d}",sub_soon:"باش تكمل بلا ما يتقطع، تواصل مع NOBTK.",sub_btn:"تواصل مع NOBTK فالواتساب",sub_wa:"السلام NOBTK، بغيت نخلص الاشتراك ديال الصالون {s}.",pin_shop:"المعرف ديال الصالون",pin_code:"الكود ديال الصالون",shop_off:"هاد الصالون ما خدامش بـ NOBTK دابا.",shop_missing:"ما لقيناش الصالون. شوف الرابط ولا سكاني QR ديال الصالون.",pro_t:"نتا حلاق؟",pro_p:"سجل الصالون ديالك فـ NOBTK: جوج شهور فابور.",here_btn:"أنا فالصالون",here_ok:"الحلاق عارف بلي راك فالصالون",prio_note:"الأولوية للكليان اللي فالصالون: ملي توصل، كليكي على «أنا فالصالون».",n_bump_t:"نوبتك دازت لكليان اللي كان فالصالون",n_bump_b:"ما كنتيش فالصالون فالوقت. باقي نتا الأول: اجي و كليكي على «أنا فالصالون».",lq_here:"فالصالون",b_here:"وصل",b_not_here:"مازال ما وصل",b_toast_bump:"#{n} {name} ما وصلش: #{m} اللي فالصالون دوز قبلو",travel_q:"شحال بينك و بين الصالون؟",travel_0:"أنا فالصالون",travel_lbl:"الوقت باش توصل للصالون",travel_note:"غادي نعلموك تقريبا {m} دقيقة قبل نوبتك.",travel_note0:"راك فالصالون: غادي نعلموك ملي تقرب نوبتك.",travel_far:"الصالون قريب يخوا. خرج دابا باش توصل فالوقت.",b_travel_at:"على {m} دقيقة",b_arrive:"يوصل ~{t}",lq_chair:"فالكرسي",lq_t:"الصف مباشرة",lq_live:"مباشرة",lq_you:"نتا",lq_first:"",lq_nth:"",lq_empty:"حتى واحد ما كيتسنى دابا.",pin_t:"فضاء الحلاق",pin_p:"دخل الكود ديال الصالون باش تحل لوحة التحكم.",pin_btn:"حل",pin_bad:"الكود غالط.",phone_req:"التيليفون",need_phone:"كتب نمرة مغربية صحيحة (06 ولا 07…).",already:"هاد النمرة عندها نوبة ديجا.",
st_called_p:"نوبتك: {c}.",tr3:"نوبتك",tr4:"سالات",
grace_left:"الوقت باش توصل",grace_inline:"باقي ليك {m} دقيقة باش توصل.",grace_over_client:"الوقت فات: كليان اللي فالصالون يقدر يدوز قبلك.",
cant_come:"ما نقدرش نجي",n_called_b:"{c} كيتسناك. عندك {g} دقايق باش توصل.",
n_noshow_t:"فاتتك النوبة",st_noshow_p:"ما كنتيش حاضر فنوبتك.",n_delay_t:"تأخرات نوبتك",st_delayed_p:"ما كنتيش حاضر فنوبتك: الحلاق رجعك جوج بلايص اللور. هادي آخر فرصة.",
strike_1:"تنبيه: غياب 1 من 3.",strike_2:"آخر تنبيه: جوج غيابات من 3. المرة الجاية يتبلوكا الحجز {d} أيام.",
strike_block:"3 غيابات: الحجز من التطبيق مبلوكي حتى {d}.",cancel_free:"إلغاء النوبة عمرو ما كيتحسب غياب.",
blocked_msg:"هاد النمرة مبلوكية حتى {d} من بعد 3 غيابات. تقدر ديما تجي للصالون نيشان.",
policy_short:"ملي توصل نوبتك عندك {g} دقايق باش توصل. الإلغاء فابور، و لكن 3 غيابات كيبلوكيو الحجز {d} أيام. الأولوية للكليان اللي فالصالون.",
b_done:"سالا",wa_btn:"علمو فالواتساب",wa_sent:"تعلم",wa_soon:"سلام {name}، نوبتك قربات فـ {s}، تقريبا {m} دقيقة. الرقم ديالك: {n}. نتسناوك!",wa_now:"سلام {name}، وصلات نوبتك فـ {s} ({c}). أجي دابا، عندك {g} دقايق. الرقم ديالك: {n}.",closed_now:"الصالون مسدود. كيتحل {d} مع {h}.",closed_d_today:"اليوم",closed_d_tom:"غدا",closed_d_day:"{d}",closed_short:"مسدود · كيتحل {d} مع {h}",full_day:"الصف عامر اليوم: الصالون كيسد مع {h}. رجع غدا.",full_short:"عامر اليوم",
grace_once:"هاد المرة بلا تنبيه، ولكن الغياب الجاي غادي يتحسب حتى بلا تنبيه.",b_grace_used:"أول نسيان لرقم {n}: بلا تنبيه، الجاي غادي يتحسب.",
bp_pause:"استراحة",bp_resume:"رجع",bp_on:"فاستراحة",bp_chip:"فاستراحة",
ren_t:"بدل السمية",ren_ok:"سجل",ren_cancel:"لغي",ren_btn:"بدل السمية",su_t:"مرحبا بك فـ NOBTK",su_q:"شحال من حلاق خدام فالصالون ديالك؟",su_solo:"غير أنا",su_solo_s:"خدام بوحدك",su_n:"{n} حلاقة",su_names:"شنو سميتهم؟",su_names_h:"الكليان يقدرو يختارو الحلاق ديالهم، ونتا تشوف الحلاقات ديال كل واحد.",su_name_ph:"سمية الحلاق {i}",su_go:"يالاه نبداو",su_back:"رجع",su_need:"كتب السمية ديال كل حلاق.",
team_t:"الفريق ديالي",team_solo:"خدام بوحدك.",team_edit:"بدل الفريق",
wk_t:"شكون خدام اليوم؟",wk_h:"حيد العلامة على اللي غايب: الكليان ما يقدروش يختاروه اليوم.",wk_ok:"صافي",wk_need:"خاص على الأقل حلاق واحد يخدم.",wk_edit:"شكون خدام اليوم",off_today:"غايب اليوم",off_moved:"{b} غايب اليوم: غادي تدوز مع أول حلاق خاوي.",
pb_t:"على حساب الحلاق",pb_today:"اليوم",pb_week:"آخر 7 أيام",pb_cuts:"{n} حلاقة",pb_cut1:"{n} حلاقة",wk_solo:"آخر 7 أيام: {n} حلاقة · {r}",wk_solo1:"آخر 7 أيام: {n} حلاقة · {r}",anon:"كليان",b_plus1:"+1 فالصالون",b_plus1_h:"كليان بلا سمية، كيتزاد بضغطة وحدة.",b_plus1_ok:"رقم {n} تزاد",pref_t:"الحلاق ديالك",pref_any:"اللي خوا اللول",pref_any_s:"الأسرع",b_pref:"الحلاق",b_pref_chip:"← {b}",with_b:"مع {b}",
b_barbers:"الحلاقة (واحد لكل كرسي)",b_barbers_h:"الكليان يقدرو يختارو الحلاق ديالهم.",b_svcs:"الخدمات والأثمنة",b_svc_name:"الخدمة",b_svc_price:"الثمن",b_svc_min:"المدة",b_svc_add:"+ زيد خدمة",b_svc_real:"اليوم فالحقيقة: {m} دقيقة",b_hours:"الأوقات",b_closed:"مسدود",
days7:"الاثنين,الثلاثاء,الأربعاء,الخميس,الجمعة,السبت,الأحد",today_h:"اليوم {a} – {b}",today_closed:"مسدود اليوم",
net_off:"ما كاينش الانترنت",net_off_p:"الحاجات اللي درتي محفوظين فالتيليفون وغادي يتصيفطو ملي يرجع الريزو.",net_wait:"{n} حاجة كتسنى",net_back:"رجع الانترنت: كلشي تصيفط",
b_rev_hide:"خبي المدخول فهاد الشاشة",b_rev_noonline:"ما تسجلش المدخول فالانترنت",b_rev_noonline_h:"المدخول ديال النهار ما بقاش كيتسجل.",b_rev_show:"بين",
b_noblame:"بلا تنبيه لرقم {n}: يمكن ما وصلاتوش التنبيه.",st_noshow_nob:"دازت نوبتك. هاد المرة بلا تنبيه: يمكن التنبيه ما خدمش. شعل التنبيهات للمرة الجاية.",
share_t:"جيب الكليان ديالك",share_p:"صيفط اللين ديال الصالون. الكليان ياخدو نوبتهم بلا ما يعيطو ليك.",share_wa:"واتساب",share_copy:"نسخ اللين",share_more:"شارك…",share_copied:"تنسخ اللين: حطو فالبيو ديال إنستغرام ولا فالستوري.",share_msg:"خود نوبتك عند {s} بلا ما تسنى:",
ph_more:"+ زيد التصويرة ديالك (اختياري)",auto_day:"نهار جديد: الصف ديال البارح تسالا.",chg_shop:"بدل الصالون",ph_t:"التصويرة ديالك (اختياري)",ph_h:"باش الحلاق يعرفك ملي توصل نوبتك.",ph_add:"زيد تصويرة",ph_chg:"بدل",ph_del:"حيد",photo_err:"ما قدرناش نقراو هاد التصويرة. جرب وحدة أخرى.",b_photo:"تصويرة الصالون",b_photo_h:"الكليان كيشوفوها فليستة الصالونات وفالتيكي ديالهم.",b_photo_add:"ختار تصويرة",b_photo_saved:"التصويرة تسجلات",ios_t:"ثبت NOBTK فالآيفون ديالك",ios_c:"فالآيفون، التنبيهات كيوصلو غير إلا زدتي NOBTK للشاشة الرئيسية (iOS 16.4 ولا جديد). ولا خلي هاد الصفحة محلولة.",ios_b:"زيد NOBTK للشاشة الرئيسية: كيتحل بحال تطبيق، والشاشة كتبقى شاعلة.",ios_1:"ورك على بوطون المشاركة {i} لتحت فـ Safari",ios_2:"ختار « Sur l'écran d'accueil »",ios_3:"ورك « Ajouter »، ومن بعد حل NOBTK من الأيقونة",ios_4:"فالتطبيق، شعل التنبيهات",fin_sub:"{c} · رقم {n} {name}",fin_next:"من بعد: رقم {n}",fin_nonext:"ما كاين حتى واحد من بعد",undo_msg:"رقم {n} {name} سالا",undo:"رجع",undone:"ترجع: رقم {n} رجع عند {c}",remote_t:"بوطون سالا من بعيد",remote_h:"بوطون بلوتوث صغير (تيليكوموند ديال السيلفي) ولا بوطون الصوت + فالتيليفون كيدير سالا للكرسي اللي ختاريتي. الصوت − كيرجع. فالكمبيوتر: الأزرار 1 حتى 4.",remote_off:"لا",remote_h_ios:"فالآيفون، بوطون الصوت ما كيخدمش. خود تيليكوموند بلوتوث صغيرة ديال « page turner » ولا ديال البريزونطاسيون (كتصيفط Entrée ولا الفليشات): كدير سالا، والفليشة ديال اليسار كترجع.",b_auto:"الزبون اللي من بعد كيدوز هنا أوتوماتيكيا.",b_fill:"دخل اللي من بعد",b_grace_left:"الوصول {t}",
b_notcome:"ما جاش؟",b_delay:"رجعو جوج بلايص",b_absent_confirm:"غايب",b_delayed_chip:"مأخر",b_strike_chip:"{s}/3 غيابات",
b_abs_t:"غيابات الزبناء",b_rule:"الزبون عندو {g} دقايق باش يوصل. ما جاش: رجعو مرة وحدة جوج بلايص، ولا حسبو غايب. الغياب 1 = تنبيه، 2 = آخر تنبيه، 3 = الحجز من التطبيق مبلوكي {d} أيام. يقدر ديما يجي للصالون. الأولوية للي فالصالون: إلا ما وصلش فالوقت و كاين واحد كيتسنى فالصالون، كيدوز هو أوتوماتيكيا.",
b_abs_none:"حتى غياب ما زال. الزبناء اللي تحسبو غايبين كيبانو هنا.",b_blocked:"مبلوكي",b_until:"حتى {d}",b_forgive:"سامحو",
lv_chair:"فالكرسي",lv_wait:"كيتسناو",lv_you:"بلاصتك",b_grace:"الوقت باش يوصل",b_blockdays:"البلوكاج من بعد 3 غيابات",days:"أيام",phone:"التيليفون (اختياري)"});
const DEFAULT_SERVICES=[
 {id:"coupe",fr:"Coupe classique",ar:"حلاقة عادية",price:50,min:20},
 {id:"degrade",fr:"Dégradé",ar:"ديكراديه",price:60,min:25},
 {id:"barbe",fr:"Barbe",ar:"اللحية",price:30,min:15},
 {id:"combo",fr:"Coupe + Barbe",ar:"حلاقة + لحية",price:80,min:35},
 {id:"enfant",fr:"Enfant (−12 ans)",ar:"حلاقة الدراري",price:40,min:15}
];
const ls={get(k,d=null){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
let lang=ls.get("nobtk-lang","fr");
function t(k,v){let s=(STR[lang]&&STR[lang][k])??STR.fr[k]??k;if(v)for(const x in v)s=s.split("{"+x+"}").join(v[x]);return s}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function SERVICES_L(){const l=(typeof Store!=="undefined"&&Store.shop&&Store.shop.services)||null;
 return Array.isArray(l)&&l.length?l.map((x,i)=>({id:x.id||("s"+i),fr:x.name,ar:x.name,price:+x.price||0,min:+x.minutes||+x.min||20})):DEFAULT_SERVICES}
const svc=id=>{const l=SERVICES_L();return l.find(s=>s.id===id)||DEFAULT_SERVICES.find(s=>s.id===id)||l[0]};
const svcName=id=>svc(id)[lang]||svc(id).fr;
const money=n=>lang==="ar"?`${n} ${t("dh")}`:`${n} ${t("dh")}`;
const mins=ms=>Math.max(0,Math.round(ms/60000));
const hhmm=ts=>new Date(ts).toLocaleTimeString(lang==="ar"?"ar-MA":"fr-MA",{hour:"2-digit",minute:"2-digit"});
const ICON={
 bell:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
 up:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
 x:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
 plus:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 pause:'<svg class="i" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
 play:'<svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>',
 car:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/></svg>',
 chair:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10v8H7zM5 11h14v4H5zM12 15v6M8 21h8"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/></svg>'
};

/* ================= Sound / alerts ================= */
let actx=null;
function unlockAudio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume()}catch{}}
document.addEventListener("pointerdown",unlockAudio,{passive:true});
function chime(strong){if(!actx)return;try{const notes=strong?[784,988,1175,1568]:[880,1175];notes.forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type="sine";o.frequency.value=f;const t0=actx.currentTime+i*.15;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.28,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.55);o.connect(g).connect(actx.destination);o.start(t0);o.stop(t0+.6)})}catch{}}
// Inside the NOBTK Android app the page has no Notification API: the app shows the alert itself.
const AN=!!(window.NobtkAndroid&&window.NobtkAndroid.notify);
function askAndroidNotify(){return new Promise(res=>{window.NOBTK_NOTIF=st=>{window.NOBTK_NOTIF=null;res(st)};try{window.NobtkAndroid.requestNotify()}catch(e){res("denied")}})}
function sysNotify(title,body){if(AN){try{if(window.NobtkAndroid.notifyPermission()==="granted")window.NobtkAndroid.notify(title,body)}catch{}return}try{if(!("Notification" in window)||Notification.permission!=="granted")return;const o={body,tag:"nobtk",icon:"icon-192.png",badge:"icon-192.png",vibrate:[200,100,200]};if(navigator.serviceWorker&&navigator.serviceWorker.ready){navigator.serviceWorker.ready.then(r=>r.showNotification(title,o)).catch(()=>{try{new Notification(title,o)}catch{}})}else new Notification(title,o)}catch{}}
function vibrate(p){try{navigator.vibrate&&navigator.vibrate(p)}catch{}}
// iPhone / iPad: Safari can only alert and stay awake when NOBTK is added to the Home Screen
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const STANDALONE=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
const SHARE_I=`<span class="shr"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span>`;
function iosCard(kind){if(!IOS||STANDALONE||ls.get("nobtk-ios-x-"+kind,false))return null;const el=document.createElement("div");el.className="ios";
 el.innerHTML=`<button class="x" type="button" aria-label="OK">×</button><b>${t("ios_t")}</b><p>${t(kind==="client"?"ios_c":"ios_b")}</p><ol><li>${t("ios_1",{i:SHARE_I})}</li><li>${t("ios_2")}</li><li>${t("ios_3")}</li>${kind==="client"?`<li>${t("ios_4")}</li>`:""}</ol>`;
 el.querySelector(".x").onclick=()=>{ls.set("nobtk-ios-x-"+kind,true);el.remove()};return el}
// keeps the screen on (barber dashboard), where the browser allows it
const okPhoto=u=>typeof u==="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(u)&&u.length<300000;
const cav=(x,sm)=>x&&okPhoto(x.photo)?`<img class="cav${sm?" sm":""}" src="${x.photo}" alt="">`:"";
function keepAwake(){let lock=null;const get=async()=>{try{if(navigator.wakeLock&&document.visibilityState==="visible"&&!lock){lock=await navigator.wakeLock.request("screen");lock.addEventListener("release",()=>{lock=null})}}catch{}};
 const vis=()=>get();document.addEventListener("visibilitychange",vis);document.addEventListener("click",vis,{once:true});get();
 return()=>{document.removeEventListener("visibilitychange",vis);try{lock&&lock.release()}catch{}}}
function toast(msg){const box=document.getElementById("toasts");const el=document.createElement("div");el.className="toast";el.innerHTML=`<i></i><span>${esc(msg)}</span>`;box.appendChild(el);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>el.remove(),4200)}

/* ================= Store (live db or local fallback) ================= */
const DEFAULT_SHOP={name:"Barber Shop Mohammedia",paused:false,chairs:2,grace:5,blockDays:7};
const MAX_STRIKES=3;
const Store={mode:"connecting",ready:false,staff:false,authReady:false,busy:0,shop:{...DEFAULT_SHOP},tickets:[],clients:[],L:new Set(),readonly:false,
 on(f){this.L.add(f);return()=>this.L.delete(f)},emit(){this.L.forEach(f=>{try{f()}catch(e){console.error(e)}});updateModePill()},
 async setTicket(){},async patchTicket(){},async delTicket(){},async patchShop(){},async setClient(){},async delClient(){}};
function writeFail(e){console.warn(e);if(e&&(e.code==="invalid_argument"||e.code==="permission-denied")){Store.readonly=true;toast(t("readonly"))}else if(e&&e.code==="quota_exceeded"){toast(e.message||"Quota")}}

function startLocal(){
 const KEY="nobtk-local-v1";let st=ls.get(KEY,null);
 const fresh=!st;if(!st)st={shop:{...DEFAULT_SHOP},tickets:{},clients:{}};
 const fix=()=>{if(!st.clients)st.clients={};if(st.shop&&/Gu[ée]liz/.test(st.shop.name||""))st.shop.name=DEFAULT_SHOP.name};fix();
 let bc=null;try{bc=new BroadcastChannel("nobtk")}catch{}
 const sync=()=>{Store.shop={...DEFAULT_SHOP,...st.shop};Store.tickets=Object.entries(st.tickets).map(([id,v])=>({id,...v}));Store.clients=Object.entries(st.clients).map(([id,v])=>({id,...v}));Store.emit()};
 const load=()=>{const s=ls.get(KEY,null);if(s){st=s;fix()}sync()};
 const save=()=>{ls.set(KEY,st);try{bc&&bc.postMessage(1)}catch{}sync()};
 if(bc)bc.onmessage=load;window.addEventListener("storage",e=>{if(e.key===KEY)load()});
 Store.setTicket=async(id,d)=>{st.tickets[id]={...d};save()};
 Store.patchTicket=async(id,p)=>{if(st.tickets[id]){st.tickets[id]={...st.tickets[id],...p};save()}};
 Store.delTicket=async id=>{delete st.tickets[id];save()};
 Store.patchShop=async p=>{st.shop={...st.shop,...p};save()};
 Store.setClient=async(id,d)=>{st.clients[id]={...d};save()};
 Store.delClient=async id=>{delete st.clients[id];save()};
 Store.saveDay=async(k,d)=>{st.days=st.days||{};st.days[k]={...(st.days[k]||{}),...d};save()};
 Store.loadDays=async()=>Object.values(st.days||{}).sort((a,b)=>a.date<b.date?1:-1).slice(0,7);
 // on one device without a server (demo), this phone plays both parts; with a server, the salon screen still needs the salon code
 Store.staff=!NC.firebase;Store.authReady=true;Store.mode="local";Store.ready=true;load();
 if(fresh)A.examples();
}
function startDb(db,shopId,auth){
 const base="shops/"+shopId;
 const col=db.collection(base+"/tickets"),cl=db.collection(base+"/clients"),shopRef=db.doc(base);
 const pv=db.collection(base+"/private"),FV=firebase.firestore.FieldValue,PII=["name","phone","photo"];
 const got={t:false,s:false};let fellBack=false,slow=null,pub=[],priv={},staffSubs=[],memberSub=null;
 const done=()=>{if(fellBack)return;if(got.t&&got.s&&!Store.ready){Store.ready=true;clearTimeout(slow)}Store.emit()};
 const fail=e=>{console.warn("db",e);if(!Store.ready&&!fellBack){fellBack=true;clearTimeout(slow);startLocal()}};
 slow=setTimeout(()=>{if(!Store.ready&&!fellBack){fellBack=true;startLocal()}},12000);
 // The public ticket has numbers and times only; the salon's own phone adds names and phones from the private cards.
 const merge=()=>{if(fellBack)return;Store.tickets=pub.map(x=>{const p=priv[x.id]||{};return Store.staff?{...x,name:p.name||x.name||("N°"+x.num),phone:p.phone||x.phone||"",photo:p.photo||x.photo||null}:x})};
 const read=d=>{const v={id:d.id,...d.data({serverTimestamps:"estimate"})};if(v.ts&&v.ts.toMillis){v.created=v.ts.toMillis();if(v.pos==null)v.pos=v.created}return v};
 shopRef.onSnapshot(s=>{if(fellBack)return;Store.shopExists=s.exists;Store.shop={...DEFAULT_SHOP,...(s.exists?s.data():{})};got.s=true;done()},fail);
 col.onSnapshot({includeMetadataChanges:true},s=>{if(fellBack)return;Net.cache=s.metadata.fromCache;pub=s.docs.map(read);merge();got.t=true;done();Net.draw()},fail);
 // ---- who is using this phone: a salon account (members/{uid} names its salon) or a client
 function setStaff(on){if(fellBack)return;if(on===Store.staff&&Store.authReady)return;Store.staff=on;Store.authReady=true;staffSubs.forEach(f=>f());staffSubs=[];priv={};Store.clients=[];
  if(on){const e=x=>console.warn("staff",x);
   staffSubs=[pv.onSnapshot(s=>{priv={};s.docs.forEach(d=>{priv[d.id]=d.data()});merge();Store.emit()},e),
    cl.onSnapshot(s=>{Store.clients=s.docs.map(d=>({id:d.id,...d.data()}));Store.emit()},e)]}
  merge();if(Store.onStaff)Store.onStaff(on);Store.emit()}
 auth.onAuthStateChanged(u=>{if(memberSub){memberSub();memberSub=null}
  if(!u||u.isAnonymous)return setStaff(false);
  // live: when the owner gives a new code, the old phones lose access at once
  memberSub=db.doc("members/"+u.uid).onSnapshot(s=>{if(!s.exists&&s.metadata.fromCache)return;
   if(!s.exists){setStaff(false);auth.signOut().catch(()=>{});return}
   setStaff((s.data()||{}).shopId===shopId)},()=>setStaff(false))});
 Store.login=async code=>{const rev=Store.shop.loginRev;if(!rev)throw{code:"no-login"};const A2=window.NOBTK_AUTH;await auth.signInWithEmailAndPassword(A2.email(shopId,rev),A2.clean(code))};
 const clientUid=async()=>{if(!auth.currentUser)await auth.signInAnonymously();return auth.currentUser.uid};
 // Offline, a write is kept on the phone and sent later: don't wait for the server, only for the local copy to update.
 const W=pr=>Net.track(pr.catch(writeFail));
 const split=d=>{const a={},b={};for(const k in d)(PII.includes(k)?b:a)[k]=d[k];return[a,b]};
 const clean=o=>{const r={};for(const k in o)if(o[k]!==undefined&&!(k==="photo"&&!o[k]))r[k]=o[k];return r};
 Store.setTicket=async(id,d)=>{const[a,b]=split(d);const w=db.batch();
  if(Store.staff){w.set(col.doc(id),clean(a));w.set(pv.doc(id),clean(b));return W(w.commit())}
  // a client: ticket, private card and "last ticket" marker go together, and the server checks all three
  const uid=await clientUid(),key=window.NOBTK_AUTH.newKey(),ts=FV.serverTimestamp();ls.set("nobtk-key-"+id,key);
  w.set(col.doc(id),{num:Math.round(a.num),ts,pref:a.pref??null,alertOk:!!a.alertOk,svc:a.svc,src:"app",status:"waiting",onWay:false,chair:null,etaAtJoin:+a.etaAtJoin||0,travel:a.travel??null,uid});
  w.set(pv.doc(id),clean({name:b.name,phone:b.phone,photo:b.photo,consentAt:a.consentAt||Date.now(),uid,key}));
  w.set(db.doc(base+"/turns/"+uid),{at:ts,tid:id});
  return Promise.race([w.commit(),new Promise(r=>setTimeout(r,8000))])};
 const linked={};
 Store.patchTicket=(id,p)=>{const[a,b]=split(p);
  if(Store.staff){const w=db.batch();if(Object.keys(a).length)w.update(col.doc(id),a);if(Object.keys(b).length)w.set(pv.doc(id),b,{merge:true});return W(w.commit())}
  return W((async()=>{const uid=await clientUid(),x=pub.find(y=>y.id===id);
   // ticket taken in another browser: prove it with the key from the link, once
   if(x&&x.uid!==uid&&!linked[id]){const key=ls.get("nobtk-key-"+id,null);if(key){await db.doc(base+"/links/"+uid).set({tid:id,key});linked[id]=1}}
   await col.doc(id).update(a)})())};
 Store.delTicket=id=>{const w=db.batch();w.delete(col.doc(id));w.delete(pv.doc(id));return W(w.commit())};
 Store.patchShop=p=>W(shopRef.update(p));
 Store.saveDay=(k,d)=>db.collection(base+"/days").doc(k).set(d,{merge:true}).catch(e=>console.warn(e));
 Store.loadDays=()=>db.collection(base+"/days").orderBy("date","desc").limit(7).get().then(s=>s.docs.map(d=>d.data())).catch(()=>[]);
 Store.setClient=(id,d)=>cl.doc(id).set(d).catch(writeFail);
 Store.delClient=id=>cl.doc(id).delete().catch(writeFail);
 Store.mode="live";
}

/* ================= Connection ================= */
// A bar at the top says when the phone has no connection, and how many actions wait to be sent.
const Net={pending:0,cache:false,shownOff:false,timer:null,
 track(pr){this.pending++;this.draw();pr.finally(()=>{this.pending=Math.max(0,this.pending-1);this.draw()});return Promise.race([pr,new Promise(r=>setTimeout(r,350))])},
 off(){return Store.mode==="live"&&(!navigator.onLine||this.cache)},
 draw(){let el=document.getElementById("netbar");if(!el){el=document.createElement("div");el.id="netbar";el.setAttribute("role","status");document.body.appendChild(el)}
  const off=this.off();
  if(off){if(!this.timer&&!this.shownOff)this.timer=setTimeout(()=>{this.timer=null;if(this.off()){this.shownOff=true;this.draw()}},2500);
   if(this.shownOff){el.className="netbar off";el.innerHTML=`<b>${t("net_off")}</b>${this.pending?` · ${t("net_wait",{n:this.pending})}`:""}<span>${t("net_off_p")}</span>`}return}
  clearTimeout(this.timer);this.timer=null;
  if(this.shownOff){this.shownOff=false;el.className="netbar back";el.innerHTML=`<b>${t("net_back")}</b>`;setTimeout(()=>{if(!this.shownOff)el.className="netbar"},2500)}}};
window.addEventListener("online",()=>Net.draw());window.addEventListener("offline",()=>Net.draw());

/* ================= Derived state ================= */
// The salon's day starts at 05:00: tickets from before are yesterday's, hidden and archived automatically.
const DAY_START_H=5;
function dayStart(){const d=new Date();if(d.getHours()<DAY_START_H)d.setDate(d.getDate()-1);d.setHours(DAY_START_H,0,0,0);return d.getTime()}
const isStale=x=>!x.ex&&(x.created||0)<dayStart();
// How long cuts really take: today's finished cuts set the pace (from 3 cuts on), else the pace saved from earlier days.
function paceNow(){const d=Store.tickets.filter(x=>x.status==="done"&&x.startedAt&&x.doneAt&&!x.ex&&!isStale(x));
 if(d.length>=3){const r=d.map(x=>((x.doneAt-x.startedAt)/60000)/(svc(x.svc).min||20));return Math.min(1.8,Math.max(.7,r.reduce((a,b)=>a+b,0)/r.length))}
 const p=+Store.shop.pace;return p>0?Math.min(1.8,Math.max(.7,p)):1}
function realMin(id){const d=Store.tickets.filter(x=>x.status==="done"&&x.svc===id&&x.startedAt&&x.doneAt&&!x.ex&&!isStale(x));return d.length?Math.round(d.reduce((a,x)=>a+(x.doneAt-x.startedAt),0)/d.length/60000):null}
function durMin(id){
 const done=Store.tickets.filter(x=>x.status==="done"&&x.svc===id&&x.startedAt&&x.doneAt&&!isStale(x));
 if(done.length>=3){const avg=done.reduce((a,x)=>a+(x.doneAt-x.startedAt),0)/done.length/60000;return Math.max(5,Math.round(avg))}
 return Math.max(5,Math.round(svc(id).min*paceNow()))}
const inChairSt=x=>x.status==="chair"||x.status==="called";
const isHere=x=>!!x&&(x.src==="walkin"||!!x.arrived||x.travel===0);
// Each chair can carry its barber's name; a client may ask for one barber (pref = chair number) or take the first free.
// hours[0] is Monday. Returns null when no hours are set (nothing is enforced then).
const hm=v=>{const m=/^(\d{1,2}):(\d{2})/.exec(v||"");return m?(+m[1])*60+(+m[2]):null};
function hoursState(now=new Date()){const h=Store.shop.hours;if(!Array.isArray(h)||h.length<7)return null;
 const idx=d=>(d.getDay()+6)%7;const min=now.getHours()*60+now.getMinutes();const D=t("days7").split(",");
 // still open after midnight from yesterday's late hours
 const y=new Date(now);y.setDate(y.getDate()-1);const hy=h[idx(y)];if(hy&&hy.open){const f=hm(hy.from),to=hm(hy.to);if(f!=null&&to!=null&&to<f&&min<to)return {open:true,closesIn:to-min}}
 const ht=h[idx(now)];if(ht&&ht.open){const f=hm(ht.from),to=hm(ht.to);if(f!=null&&to!=null){const end=to<=f?to+1440:to;if(min>=f&&min<end)return {open:true,closesIn:end-min,closeAt:ht.to}}}
 for(let k=0;k<8;k++){const d=new Date(now);d.setDate(d.getDate()+k);const e=h[idx(d)];if(!e||!e.open)continue;const f=hm(e.from);if(f==null)continue;if(k===0&&f<=min)continue;
  return {open:false,day:k===0?t("closed_d_today"):k===1?t("closed_d_tom"):t("closed_d_day",{d:D[idx(d)].toLowerCase()}),at:e.from}}
 return {open:false,day:"",at:""}}
function todayHours(){const h=Store.shop.hours;if(!Array.isArray(h)||h.length<7)return"";const d=h[(new Date().getDay()+6)%7];if(!d)return"";return d.open?t("today_h",{a:d.from||"",b:d.to||""}):t("today_closed")}
function chairName(i){const b=(Store.shop.barbers||[])[i];return (b&&String(b).trim())||t("chair")+" "+(i+1)}
const hasNames=()=>(Store.shop.barbers||[]).some(b=>b&&String(b).trim());
const pad2=n=>String(n).padStart(2,"0");
const todayKey=()=>{const d=new Date(dayStart());return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())};
// "Qui travaille aujourd'hui ?": an absent barber is out of the line for the day (never all of them)
// a barber on a break (prayer, lunch) takes no new client; clients who chose him keep waiting for him
const isBreak=i=>{const b=Store.shop.bpause;return Array.isArray(b)&&!!b[i]};
const MAX_CH=10;
function maxB(){return Math.max(1,Math.min(MAX_CH,+Store.shop.maxBarbers||4))}
function nCh(){return Math.max(1,Math.min(maxB(),+Store.shop.chairs||1))}
// subscription: paid until the end of paidUntilMs, then 3 days of grace before clients are blocked (the server enforces the same rule)
function subInfo(){const u=+Store.shop.paidUntilMs;if(!u)return null;const now=Date.now(),G=3*864e5;return{exp:now>u+G,late:now>u&&now<=u+G,left:Math.ceil((u-now)/864e5),graceLeft:Math.max(1,Math.ceil((u+G-now)/864e5)),date:new Date(u).toLocaleDateString(lang==="ar"?"ar-MA":"fr-FR",{day:"numeric",month:"long"}),trial:!!Store.shop.onTrial}}
function nobtkWa(m){return "https://wa.me/212634364422?text="+encodeURIComponent(m)}
function isOff(i){const w=Store.shop.working;if(!w||w.day!==todayKey()||!Array.isArray(w.on))return false;const n=nCh();if(!w.on.slice(0,n).some(Boolean))return false;return w.on[i]===false}
const prefOf=(x,n)=>(x&&x.pref!=null&&+x.pref<n&&!isOff(+x.pref))?+x.pref:null;
const prefOk=(x,i,n)=>{const p=prefOf(x,n);return p==null||p===i};
function Q(){
 const all=Store.tickets.filter(x=>!isStale(x)).sort((a,b)=>a.num-b.num);
 const chairs=nCh();
 const waiting=all.filter(x=>x.status==="waiting").sort((a,b)=>(isHere(b)-isHere(a))||((a.pos??a.num)-(b.pos??b.num)));
 const inChair=Array.from({length:chairs},(_,i)=>all.find(x=>inChairSt(x)&&x.chair===i)||null);
 const now=Date.now();
 const free=inChair.map((x,i)=>{if(isOff(i)&&!x)return Infinity;if(!x)return 0;const d=durMin(x.svc)*60000;return Math.max(60000,(x.startedAt||x.calledAt||now)+d-now)});
 const eta={},ahead={},goes={};
 // an absent barber takes no new client once his chair is empty
 free.forEach((f,j)=>{if(isBreak(j)&&!isOff(j))free[j]=Math.max(f,15*60000)});
 const pick=()=>{let k=-1;for(let j=0;j<free.length;j++)if(!isOff(j)&&!isBreak(j)&&(k<0||free[j]<free[k]))k=j;if(k<0)for(let j=0;j<free.length;j++)if(!isOff(j)&&(k<0||free[j]<free[k]))k=j;return k<0?0:k};
 waiting.forEach((x,i)=>{const p=prefOf(x,chairs);let k=p;if(k==null)k=pick();
  eta[x.id]=free[k];goes[x.id]=k;ahead[x.id]=p==null?i:waiting.slice(0,i).filter(y=>{const py=prefOf(y,chairs);return py==null||py===p}).length;free[k]+=durMin(x.svc)*60000});
 const avail=free.map((f,j)=>j).filter(j=>!isOff(j)&&!isBreak(j));
 const nextFree=Math.min(...(avail.length?avail:free.map((f,j)=>j).filter(j=>!isOff(j))).map(j=>free[j]).filter(isFinite),Infinity);
 // the wait for one barber, for the client's choice
 const freeFor=i=>{let f=inChair[i]?Math.max(60000,(inChair[i].startedAt||now)+durMin(inChair[i].svc)*60000-now):0;if(isBreak(i))f=Math.max(f,15*60000);waiting.forEach(x=>{if(goes[x.id]===i)f+=durMin(x.svc)*60000});return f};
 const done=all.filter(x=>x.status==="done"),noshow=all.filter(x=>x.status==="noshow");
 return {all,chairs,waiting,inChair,eta,ahead,goes,nextFree:isFinite(nextFree)?nextFree:0,freeFor,done,noshow};
}
const phoneKey=p=>{let d=String(p||"").replace(/\D/g,"");if(d.startsWith("212"))d="0"+d.slice(3);if(d.length===9&&/^[5-7]/.test(d))d="0"+d;return /^0[5-7]\d{8}$/.test(d)?d:null};
function clientRec(phone){const k=phoneKey(phone);if(!k)return null;const c=Store.clients.find(x=>x.id===k);if(!c)return null;
 if(c.blockedUntil&&c.blockedUntil<Date.now())return {...c,strikes:0,blockedUntil:null};return c}
const strikesOf=phone=>(clientRec(phone)||{}).strikes||0;
const graceMs=()=>(+Store.shop.grace||5)*60000;
const blockDays=()=>+Store.shop.blockDays||7;
const dateStr=ts=>new Date(ts).toLocaleDateString(lang==="ar"?"ar-MA":"fr-MA",{weekday:"long",day:"numeric",month:"long"});
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
function strikeMsg(s,bu){if(bu&&bu>Date.now())return t("strike_block",{d:dateStr(bu)});if(s>=2)return t("strike_2",{d:blockDays()});if(s===1)return t("strike_1");return""}

/* ================= Actions ================= */
// WhatsApp link to a client, with the message already written. In Morocco, 06/07 numbers become 2126/2127.
function waLink(x,now){const k=phoneKey(x.phone);if(!k)return null;const num="212"+k.slice(1);
 const txt=now?t("wa_now",{name:x.name,s:Store.shop.name,c:chairName(x.chair??0),g:+Store.shop.grace||5,n:x.num}):t("wa_soon",{name:x.name,s:Store.shop.name,m:Math.max(1,mins(Q().eta[x.id]||0)),n:x.num});
 return "https://wa.me/"+num+"?text="+encodeURIComponent(txt)}
const WA_I='<svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>';
function waBtn(x,now){const h=waLink(x,now);if(!h)return"";const sent=x.waAt&&(now?x.waAt>=(x.startedAt||0):true);
 return `<a class="wab${sent?" sent":""}" href="${h}" target="_blank" rel="noopener" data-wa="${x.id}" title="${t("wa_btn")}" aria-label="${t("wa_btn")}">${WA_I}${sent?"✓":""}</a>`}
function canBlame(x){if(x.src!=="app")return true;if(x.alertOk)return true;const t0=(x.startedAt||Date.now())-10*60000;return !!(x.seen&&x.seen>=t0)}
const newId=()=>"t"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const A={
 async join({name,phone,svcId,src,travel,photo,pref,alertOk,consentAt}){const q=Q();const num=(q.all.reduce((m,x)=>Math.max(m,x.num||0),0))+1;const id=newId();
  const nm=String(name||"").trim().slice(0,40)||t("anon")+" "+num;
  const d={num,pos:Date.now(),name:nm,pref:(pref==null||pref==="")?null:+pref,alertOk:!!alertOk,...(consentAt?{consentAt}:{}),phone:phoneKey(phone)||(phone||"").trim().slice(0,20),svc:svcId,price:svc(svcId).price,src,status:"waiting",created:Date.now(),onWay:false,chair:null,etaAtJoin:q.nextFree+0,travel:(travel==null?null:+travel)};if(photo)d.photo=photo;
  await Store.setTicket(id,d);await A.fill();return id},
 // Puts the first person in line into every free chair. Runs after any change that can free a chair.
 async fill(){if(Store.mode==="live"&&!Store.staff)return;const used=new Set();const n=Q().chairs;for(let i=0;i<n;i++){const q=Q();if(q.inChair[i])continue;if(isOff(i)||isBreak(i))continue;const w=q.waiting.find(x=>!used.has(x.id)&&prefOk(x,i,n));if(!w)continue;used.add(w.id);await Store.patchTicket(w.id,{status:"chair",chair:i,startedAt:Date.now()})}},
 async finish(id){const x=Store.tickets.find(y=>y.id===id);if(!x)return;await Store.patchTicket(id,{status:"done",doneAt:Date.now(),startedAt:x.startedAt||Date.now()});await A.fill()},
 // Undo a Terminé tapped by mistake: the client goes back to his chair, and whoever was placed there goes back to the head of the line.
 async undoFinish(id,chair,nextId){Store.busy++;try{if(nextId)await Store.patchTicket(nextId,{status:"waiting",chair:null,startedAt:null});await Store.patchTicket(id,{status:"chair",chair,doneAt:null})}finally{Store.busy--}},
 async absent(id){const x=Store.tickets.find(y=>y.id===id);if(!x)return;const now=Date.now();const k=phoneKey(x.phone);let s=null,bu=null;
  // no warning when the client may never have been alerted (no phone alerts and the app not open around their turn)
  if(!canBlame(x)){const rec=k?Store.clients.find(c=>c.id===k):null;
   // the benefit of the doubt is given once: the next missed turn counts even without alerts
   if(!rec||!rec.graceUsed){if(k)await Store.setClient(k,{...(rec||{}),phone:k,name:x.name,strikes:(rec&&rec.strikes)||0,lastNoShow:(rec&&rec.lastNoShow)||null,blockedUntil:(rec&&rec.blockedUntil)||null,graceUsed:now});
    await Store.patchTicket(id,{status:"noshow",chair:null,noshowAt:now,strike:null,noBlame:true});await A.fill();return "noblame"}}
  if(k){const rec=Store.clients.find(c=>c.id===k)||{};s=strikesOf(x.phone)+1;if(s>=MAX_STRIKES)bu=now+blockDays()*864e5;await Store.setClient(k,{phone:k,name:x.name,strikes:s,lastNoShow:now,blockedUntil:bu,...(rec.graceUsed?{graceUsed:rec.graceUsed}:{})})}
  await Store.patchTicket(id,{status:"noshow",chair:null,noshowAt:now,strike:s,blockedUntil:bu});await A.fill()},
 async delay(id){const x=Store.tickets.find(y=>y.id===id);const w=Q().waiting;if(!x||!w.length||x.delayed)return;
  const a=w[Math.min(1,w.length-1)],b=w.length>2?w[2]:null;const pa=a.pos??a.num;const pos=b?(pa+(b.pos??b.num))/2:pa+1;
  await Store.patchTicket(id,{status:"waiting",chair:null,startedAt:null,pos,delayed:true,onWay:false});await A.fill()},
 async forgive(k){const c=Store.clients.find(x=>x.id===k);if(!c)return;await Store.setClient(k,{phone:c.phone||k,name:c.name||"",strikes:0,lastNoShow:c.lastNoShow||null,blockedUntil:null})},
 async cancel(id,byShop){const x=Store.tickets.find(y=>y.id===id);await Store.patchTicket(id,{status:"cancelled",byShop:!!byShop,chair:null});if(x&&inChairSt(x))await A.fill()},
 async onWay(id){await Store.patchTicket(id,{onWay:true,onWayAt:Date.now()})},
 async here(id){await Store.patchTicket(id,{arrived:true,arrivedAt:Date.now()});await A.fill()},
 // A client whose turn came but who is not in the shop gives the chair to a client who is there, and stays at the head of the line.
 async bump(id){const x=Store.tickets.find(y=>y.id===id);if(!x)return;const w=Q().waiting;const minPos=w.reduce((m,y)=>Math.min(m,y.pos??y.num),x.pos??x.num);
  await Store.patchTicket(id,{status:"waiting",chair:null,startedAt:null,pos:minPos-1,bumps:(x.bumps||0)+1,bumpedAt:Date.now()});await A.fill()},
 async setTravel(id,m){await Store.patchTicket(id,{travel:+m})},
 async up(id){const w=Q().waiting;const i=w.findIndex(x=>x.id===id);if(i<1)return;const a=w[i],b=w[i-1];const pa=a.pos??a.num,pb=b.pos??b.num;await Store.patchTicket(a.id,{pos:pb});await Store.patchTicket(b.id,{pos:pa})},
 async examples(){Store.busy++;try{const names=["Youssef","Amine","Hamza","Mehdi","Ayoub","Othmane","Zakaria","Karim"];const SL=SERVICES_L();const svcs=[1,3,0,2,1,4].map(i=>SL[i%SL.length].id);const srcs=["app","walkin","app","phone","app","app"];
  const q=Q();let num=q.all.reduce((m,x)=>Math.max(m,x.num||0),0);const now=Date.now();const start=Math.floor(Math.random()*4);
  const phones=[];for(let i=0;i<5;i++)phones.push("06"+String(61000000+Math.floor(Math.random()*38999999)));
  // one sample client already has an absence, so the warning badge is visible in the demo
  await Store.setClient(phones[3],{phone:phones[3],name:names[(start+3)%names.length],strikes:1,lastNoShow:now-3*864e5,blockedUntil:null,ex:true});
  for(let i=0;i<5;i++){num++;const id=newId()+i;await Store.setTicket(id,{num,pos:now-(18-i*3)*60000,name:names[(start+i)%names.length],phone:phones[i],svc:svcs[i],src:srcs[i],status:"waiting",ex:true,created:now-(18-i*3)*60000,onWay:i===1,chair:null,etaAtJoin:(i+1)*20*60000})}
  const n=Q().chairs;for(let c=0;c<n;c++){const qq=Q();if(!qq.inChair[c]&&qq.waiting.length){await Store.patchTicket(qq.waiting[0].id,{status:"chair",chair:c,startedAt:now-(8+c*6)*60000})}}}finally{Store.busy--}},
 // onlyStale: the automatic reset, which archives yesterday's tickets and leaves today's.
 async newDay(onlyStale){Store.busy++;try{
  const set=onlyStale?Store.tickets.filter(isStale):Store.tickets.slice();if(!set.length)return;
  const real=set.filter(x=>!x.ex);const pad=n=>String(n).padStart(2,"0");
  const dayKey=ts=>{const d=new Date((ts||Date.now())-DAY_START_H*3600e3);return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
  const groups={};real.forEach(x=>{(groups[dayKey(x.created)]=groups[dayKey(x.created)]||[]).push(x)});
  if(Store.saveDay)for(const key in groups){const g=groups[key];const done=g.filter(x=>x.status==="done");const byHour=Array(24).fill(0);done.forEach(x=>{byHour[new Date(x.doneAt||x.created).getHours()]++});
   const sum={date:key,served:done.length,noshow:g.filter(x=>x.status==="noshow").length,app:g.filter(x=>x.src==="app").length,total:g.length,byHour,savedAt:Date.now()};
   if(!Store.shop.noRevenue)sum.revenue=done.reduce((a,x)=>a+(x.price??svc(x.svc).price),0);
   const n=nCh();if(n>1)sum.byBarber=Array.from({length:n},(_,i)=>{const d=done.filter(x=>x.chair===i);const o={name:chairName(i),served:d.length};if(!Store.shop.noRevenue)o.revenue=d.reduce((a,x)=>a+(x.price??svc(x.svc).price),0);return o});
   await Store.saveDay(key,sum)}
  // remember the real pace for tomorrow's first estimates
  const d=real.filter(x=>x.status==="done"&&x.startedAt&&x.doneAt);
  if(d.length>=3){const r=d.map(x=>((x.doneAt-x.startedAt)/60000)/(svc(x.svc).min||20));let m=r.reduce((a,b)=>a+b,0)/r.length;const old=+Store.shop.pace;if(old>0)m=(m+old)/2;await Store.patchShop({pace:Math.round(Math.min(1.8,Math.max(.7,m))*100)/100})}
  for(const x of set)await Store.delTicket(x.id)}finally{Store.busy--}}
};

/* ================= Client view ================= */
function ClientView(root,key,standalone){
 root.className="cv"+(standalone?" standalone":"");
 root.innerHTML=`<div class="banners"></div><div class="cv-body"></div><div class="called-ov" hidden></div>`;
 const body=root.querySelector(".cv-body"),bannerBox=root.querySelector(".banners"),ov=root.querySelector(".called-ov");
 const myKey="nobtk-my-"+key;
 const setT=id=>{try{const u=new URL(location.href);const k=id&&ls.get("nobtk-key-"+id,null);if(id)u.searchParams.set("t",id);else u.searchParams.delete("t");if(k)u.searchParams.set("k",k);else u.searchParams.delete("k");if(!u.searchParams.get("s")&&!PILOT)u.searchParams.set("s",SHOP_ID);history.replaceState(null,"",u)}catch{}};
 let mineAt=0;const setMine=id=>{mineAt=Date.now();ls.set(myKey,id);setT(id)},clearMine=()=>{ls.del(myKey);setT(null)};
 {const sp=new URLSearchParams(location.search),tq=sp.get("t"),kq=sp.get("k");if(tq&&/^[\w-]{1,40}$/.test(tq)&&!ls.get(myKey))ls.set(myKey,tq);if(tq&&kq&&/^[0-9a-f]{32}$/.test(kq)&&!ls.get("nobtk-key-"+tq,null))ls.set("nobtk-key-"+tq,kq)}let screen=null,picked=null,cancelArm=false,ovTimer=null,travelPick=ls.get("nobtk-travel-"+key,10),prefPick=ls.get("nobtk-pref-"+key,null),lastBeat=0;
 // phone alerts that can reach the client even when the app is closed
 const alertsWork=()=>{try{if(AN)return window.NobtkAndroid.notifyPermission()==="granted";return "Notification" in window&&Notification.permission==="granted"&&(!IOS||STANDALONE)}catch{return false}};
 // while the client's turn is close and the app is open, the ticket says so, so a missed turn is not blamed on a lost alert
 function beat(x,q,stg){if(document.visibilityState!=="visible"||Store.mode!=="live")return;if(!(stg==="next"||stg==="soon"||stg==="called"))return;const now=Date.now();if(now-lastBeat<90000)return;lastBeat=now;Store.patchTicket(x.id,{seen:now,...(alertsWork()&&!x.alertOk?{alertOk:true}:{})})}
 const firedKey=x=>"nobtk-fired-"+key+"-"+x.id+(x.delayed?"-d":"")+(x.bumps?"-b"+x.bumps:"");
 const hist=id=>ls.get("nobtk-hist-"+key+"-"+id,[]);
 const addHist=(id,title)=>{const h=hist(id);h.unshift({ts:Date.now(),title});ls.set("nobtk-hist-"+key+"-"+id,h.slice(0,20))};
 const travelOf=x=>(x&&x.travel!=null)?+x.travel:ls.get("nobtk-travel-"+key,10);
 const warnMin=x=>travelOf(x)+5;
 function banner(title,msg,strong,id){const el=document.createElement("div");el.className="banner";el.innerHTML=`<div class="ic">${ICON.bell}</div><div><small>NOBTK · ${t("now")}</small><b>${esc(title)}</b><p>${esc(msg)}</p></div>`;bannerBox.prepend(el);while(bannerBox.children.length>2)bannerBox.lastChild.remove();setTimeout(()=>el.remove(),7000);chime(strong);vibrate(strong?[300,120,300,120,500]:[200,80,200]);sysNotify(title,msg);if(id)addHist(id,title)}
 function toTop(){const sc=root.closest(".scr");if(sc)sc.scrollTop=0;else try{window.scrollTo(0,0)}catch{}}

 function renderShop(){
  body.innerHTML=`
   <section class="hero"><img class="shopav" data-k="sphoto" alt="" hidden><h1>${t("hero_t")}</h1><p class="shopname"></p>
    <div class="livebox"><div><b class="num" data-k="w">–</b><span>${t("waiting")}</span></div><div><b class="num" data-k="e">–</b><span>${t("wait_est")}</span></div></div>
    <div class="lineviz"><div class="lv-row" data-k="line"></div><div class="lv-leg"><span><i style="background:var(--accent)"></i>${t("lv_chair")}</span><span><i style="background:rgba(255,255,255,.3)"></i>${t("lv_wait")}</span><span><i style="border:1.5px dashed var(--accent)"></i>${t("lv_you")}</span></div></div></section>
   <a class="chg" href="salons.html">⇄ ${t("chg_shop")}</a>
   <div class="steps3"><div><i>1</i>${t("s1")}</div><div><i>2</i>${t("s2")}</div><div><i>3</i>${t("s3")}</div></div>
   <form class="card join" novalidate>
    <h2 style="font-size:20px">${t("join_t")}</h2>
    <div class="field"><label class="lbl" for="nm-${key}">${t("name")}</label><input id="nm-${key}" autocomplete="given-name" placeholder="${t("name_ph")}" maxlength="40"></div>
    <div class="field"><label class="lbl" for="ph-${key}">${t("phone_req")}</label><input id="ph-${key}" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 12 34 56 78" maxlength="20"></div>
    <div class="field" data-k="prefbox" hidden><span class="lbl">${t("pref_t")}</span><div class="prefs" data-k="prefs"></div></div>
    <details class="phdet" ${okPhoto(ls.get("nobtk-myphoto",null))?"open":""}><summary>${t("ph_more")}</summary><div class="mephoto"><span class="ph" data-k="myph"></span><div style="flex:1;min-width:0"><div style="display:flex;gap:6px;flex-wrap:wrap"><label class="btn ghost sm filebtn"><span data-k="phlbl"></span><input type="file" accept="image/*" data-a="phadd"></label><button type="button" class="btn ghost sm" data-a="phdel" hidden>${t("ph_del")}</button></div><small>${t("ph_h")}</small></div></div></details>
    <div class="field"><span class="lbl">${t("services")}</span><div class="svc-list" role="radiogroup">
     ${SERVICES_L().map(s=>`<button type="button" class="svc" role="radio" aria-checked="${picked===s.id}" data-s="${s.id}"><span class="rad"></span><span class="nm">${esc(s[lang])}<small>~${s.min} ${t("min")}</small></span><span class="pr">${money(s.price)}</span></button>`).join("")}
    </div></div>
    <div class="field"><span class="lbl">${t("travel_q")}</span><div class="opts" data-k="travel">${[0,5,10,15,20,30].map(m=>`<button type="button" data-tr="${m}" aria-pressed="${m===travelPick}">${m===0?t("travel_0"):m===30?"30+ "+t("min"):m+" "+t("min")}</button>`).join("")}</div><p class="policy" data-k="thint" style="text-align:start"></p></div>
    <label class="consent"><input type="checkbox" data-k="consent" ${ls.get("nobtk-consent",0)?"checked":""}><span>${t("consent")} <a href="confidentialite.html" target="_blank" rel="noopener">${t("consent_more")}</a></span></label>
    <div class="err" hidden></div>
    <button class="btn acc block" type="submit" style="font-size:16px;padding:15px">${t("join_btn")}</button>
    <p class="policy" data-k="pol"></p>
   </form>
   <a href="inscription.html" class="card" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit">
    <span style="width:40px;height:40px;border-radius:12px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;flex:none">${ICON.chair}</span>
    <span style="flex:1;min-width:0"><b style="display:block">${t("pro_t")}</b><span class="muted" style="font-size:13px">${t("pro_p")}</span></span>
    <span style="color:var(--primary);font-weight:800">→</span></a>`;
  body.querySelectorAll("[data-tr]").forEach(b=>b.onclick=()=>{travelPick=+b.dataset.tr;ls.set("nobtk-travel-"+key,travelPick);body.querySelectorAll("[data-tr]").forEach(x=>x.setAttribute("aria-pressed",x===b));updateShop()});
  const drawMe=()=>{const u=ls.get("nobtk-myphoto",null),ok=okPhoto(u);const ph=body.querySelector('[data-k="myph"]');ph.innerHTML=ok?`<img class="ph" src="${u}" alt="">`:ICON.users;body.querySelector('[data-k="phlbl"]').textContent=ok?t("ph_chg"):t("ph_add");body.querySelector('[data-a="phdel"]').hidden=!ok};drawMe();
  body.querySelector('[data-a="phadd"]').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f)return;try{const u=await window.NOBTK_IMG(f,160,.75);ls.set("nobtk-myphoto",u);drawMe()}catch(x){toast(t("photo_err"))}};
  body.querySelector('[data-a="phdel"]').onclick=()=>{ls.del("nobtk-myphoto");drawMe()};
  body.querySelectorAll(".svc").forEach(b=>b.onclick=()=>{picked=b.dataset.s;body.querySelectorAll(".svc").forEach(x=>x.setAttribute("aria-checked",x===b))});
  body.querySelector("form").onsubmit=async e=>{e.preventDefault();unlockAudio();const err=body.querySelector(".err");const name=body.querySelector("#nm-"+key).value;const phone=body.querySelector("#ph-"+key).value;
   const fail=m=>{err.textContent=m;err.hidden=false};
   if(Store.shop.paused)return fail(t("paused_msg"));
   {const hs=hoursState();if(hs&&!hs.open)return fail(t("closed_now",{d:hs.day,h:hs.at}));
    if(hs&&hs.open&&picked){const q=Q();if(mins(q.nextFree)+durMin(picked)>hs.closesIn)return fail(t("full_day",{h:hs.closeAt||""}))}}
   if(!name.trim())return fail(t("need_name"));
   if(!phoneKey(phone))return fail(t("need_phone"));
   const c=clientRec(phone);if(c&&c.blockedUntil&&c.blockedUntil>Date.now())return fail(t("blocked_msg",{d:dateStr(c.blockedUntil)}));
   if(Q().all.some(x=>phoneKey(x.phone)===phoneKey(phone)&&(x.status==="waiting"||inChairSt(x))))return fail(t("already"));
   if(!picked)return fail(t("need_svc"));
   const cbox=body.querySelector('[data-k="consent"]');if(!cbox.checked){cbox.closest(".consent").classList.add("bad");return fail(t("need_consent"))}
   cbox.closest(".consent").classList.remove("bad");const consentAt=Date.now();ls.set("nobtk-consent",consentAt);
   err.hidden=true;const jb=body.querySelector('form.join button[type="submit"]');jb.disabled=true;const mp=ls.get("nobtk-myphoto",null);let id;try{id=await A.join({name,phone,svcId:picked,src:"app",travel:travelPick,photo:okPhoto(mp)&&mp.length<60000?mp:null,pref:hasNames()&&Q().chairs>1?prefPick:null,alertOk:alertsWork(),consentAt})}catch(e){console.warn(e);if(jb.isConnected)jb.disabled=false;return fail(t(e&&e.code==="permission-denied"?"join_denied":"join_net"))}setMine(id);
   if(ls.get("nobtk-notif",null)==null)ls.set("nobtk-notif","app");update()};
 }
 function updateShop(){const q=Q();{const im=body.querySelector('[data-k="sphoto"]');if(im){const ok=okPhoto(Store.shop.photo);im.hidden=!ok;if(ok&&im.getAttribute("src")!==Store.shop.photo)im.src=Store.shop.photo}}{const hs=hoursState();const shut=hs&&!hs.open;const full=hs&&hs.open&&mins(q.nextFree)+15>hs.closesIn;
   body.querySelector(".shopname").textContent=Store.shop.name+" · "+(Store.shop.paused?t("paused"):shut?t("closed_short",{d:hs.day,h:hs.at}):full?t("full_short"):t("open"))+(!shut&&todayHours()?" · "+todayHours():"");
   const jb=body.querySelector('form.join button[type="submit"]');if(jb){jb.disabled=!!(shut||full);jb.style.opacity=shut||full?".5":""}}
  {const box=body.querySelector('[data-k="prefbox"]');const show=hasNames()&&q.chairs>1&&Array.from({length:q.chairs},(_,i)=>!isOff(i)).filter(Boolean).length>1;box.hidden=!show;
   if(show){if(prefPick!=null&&+prefPick>=q.chairs)prefPick=null;const opts=[{v:null,n:t("pref_any"),m:q.nextFree,sub:t("pref_any_s")}].concat(Array.from({length:q.chairs},(_,i)=>i).filter(i=>!isOff(i)).map(i=>({v:i,n:chairName(i),m:q.freeFor(i),sub:isBreak(i)?t("bp_chip"):""})));
    if(prefPick!=null&&isOff(+prefPick))prefPick=null;
    const h=opts.map(o=>`<button type="button" data-pref="${o.v==null?"":o.v}" aria-pressed="${(o.v==null?prefPick==null:+prefPick===o.v)}">${esc(o.n)}<small>${Store.shop.paused?"":"~"+mins(o.m)+" "+t("min")}${o.sub?" · "+o.sub:""}</small></button>`).join("");
    const pb=body.querySelector('[data-k="prefs"]');if(pb.dataset.h!==h){pb.dataset.h=h;pb.innerHTML=h;pb.querySelectorAll("[data-pref]").forEach(b=>b.onclick=()=>{prefPick=b.dataset.pref===""?null:+b.dataset.pref;ls.set("nobtk-pref-"+key,prefPick);updateShop()})}}}
  body.querySelector('[data-k="w"]').textContent=q.waiting.length;body.querySelector('[data-k="e"]').textContent=Store.shop.paused?"–":`${mins(q.nextFree)} ${t("min")}`;
  body.querySelector('[data-k="pol"]').textContent=t("policy_short",{g:+Store.shop.grace||5,d:blockDays()});
  const th=body.querySelector('[data-k="thint"]');if(th){const w=mins(q.nextFree);th.textContent=Store.shop.paused?"":(travelPick>0&&travelPick>=w?t("travel_far"):t("travel_note",{m:travelPick+5}))}
  const W=q.waiting.length,shown=Math.min(W,12);
  body.querySelector('[data-k="line"]').innerHTML=q.inChair.map(x=>`<i class="${x?"ch":"fr"}"></i>`).join("")+`<span class="sep"></span>`+Array.from({length:shown},()=>"<i></i>").join("")+(W>shown?`<b>+${W-shown}</b>`:"")+(Store.shop.paused?"":`<i class="you"></i>`)}

 function renderTicket(){
  body.innerHTML=`
   <section class="ticket"><div class="tt"><div><div class="lbl" style="color:inherit;opacity:.8">${t("your_no")}</div><div class="tno num" data-k="no"></div></div><div class="shop" data-k="shop" style="text-align:end"></div></div>
    <div class="perf"></div>
    <div class="tb"><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="rgba(255,255,255,.18)" stroke-width="9" fill="none"/><circle data-k="arc" cx="50" cy="50" r="44" stroke="var(--accent)" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="276.5" style="transition:stroke-dashoffset .6s"/></svg><div class="v"><div><b class="num" data-k="eta"></b><span data-k="etal"></span></div></div></div>
     <div class="tstat"><h2 data-k="st"></h2><p data-k="stp"></p><div class="ahead" data-k="ahead"></div></div></div>
   </section>
   <div class="track" data-k="track"><div>${t("tr1")}</div><div>${t("tr2")}</div><div>${t("tr3")}</div><div>${t("tr4")}</div></div>
   <div class="warnbox" data-k="strike" hidden></div>
   <div data-k="acts" style="display:flex;flex-direction:column;gap:8px"></div>
   <section class="card" data-k="lineCard"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><h3 style="font-size:17px">${t("lq_t")}</h3><span class="pill live"><span class="dot"></span>${t("lq_live")}</span></div><div class="lq" data-k="lineList"></div></section>
   <section class="card notif-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="font-size:17px">${t("alerts")}</h3><button class="btn ghost sm" data-a="test" type="button">${t("test")}</button></div>
    <div class="notif-st" data-k="nst"></div><div data-k="ios"></div>
    <div><div class="lbl" style="margin-bottom:6px">${t("travel_lbl")}</div><div class="opts" data-k="warn">${[0,5,10,15,20,30].map(m=>`<button type="button" data-m="${m}">${m===0?t("travel_0"):m===30?"30+ "+t("min"):m+" "+t("min")}</button>`).join("")}</div><p class="muted" data-k="tnote" style="margin:8px 0 0;font-size:13px"></p></div>
    <div><div class="lbl" style="margin-bottom:6px">${t("history")}</div><div class="hist" data-k="hist"></div></div>
   </section>
   <section class="card"><h3 style="font-size:17px;margin-bottom:6px">${t("details")}</h3><div data-k="det"></div></section>`;
  body.querySelector('[data-a="test"]').onclick=()=>{unlockAudio();banner(t("n_test_t"),t("n_test_b"),false,ls.get(myKey));updateTicket()};
  body.querySelectorAll('[data-k="warn"] button').forEach(b=>b.onclick=()=>{const id=ls.get(myKey);ls.set("nobtk-travel-"+key,+b.dataset.m);if(id)A.setTravel(id,+b.dataset.m)});
 }
 function stageOf(x,q){if(inChairSt(x))return"called";if(x.status==="done")return"done";if(x.status==="noshow")return"noshow";
  const a=q.ahead[x.id]??0,e=mins(q.eta[x.id]||0);if(a===0)return"next";if(a<=2||(travelOf(x)>0&&e<=warnMin(x)))return"soon";return"wait"}
 const RANK={wait:0,soon:1,next:2,called:3,done:4,noshow:5};
 function graceLeft(x){return (x.startedAt||Date.now())+graceMs()-Date.now()}
 function renderOverlay(x){
  const c=chairName(x.chair??0),left=graceLeft(x);
  ov.innerHTML=`<div class="pulse num">${String(x.num).padStart(2,"0")}</div><h2>${t("st_called")}</h2><p>${t("st_called_p",{c})}</p>
   <div class="cdbox">${left>0?`<span>${t("grace_left")}</span><b class="num cd">${mmss(left)}</b>`:`<b class="cd-over">${t("grace_over_client")}</b>`}</div>
   <button class="btn acc" type="button" style="margin-top:6px;min-width:200px;font-size:16px">${t("coming")}</button>
   ${isHere(x)?"":`<button class="btn ghost ovhere" type="button" style="min-width:200px;background:#FFFFFF;color:var(--primary)">${t("here_btn")}</button>`}
   <button class="btn ghost sm cantcome" type="button" style="background:rgba(255,255,255,.14);color:inherit">${t("cant_come")}</button>`;
  const oh=ov.querySelector(".ovhere");if(oh)oh.onclick=()=>{ls.set("nobtk-ov-"+key+"-"+x.id+(x.delayed?"-d":"")+(x.bumps?"-b"+x.bumps:""),true);ov.hidden=true;stopOv();A.here(x.id)};
  ov.querySelector(".btn.acc").onclick=()=>{ls.set("nobtk-ov-"+key+"-"+x.id+(x.delayed?"-d":"")+(x.bumps?"-b"+x.bumps:""),true);ov.hidden=true;stopOv();if(!x.onWay)A.onWay(x.id)};
  ov.querySelector(".cantcome").onclick=async()=>{ov.hidden=true;stopOv();await A.cancel(x.id);clearMine();update()};
 }
 function stopOv(){if(ovTimer){clearInterval(ovTimer);ovTimer=null}}
 function updateTicket(){
  const id=ls.get(myKey);const q=Q();const x=q.all.find(y=>y.id===id);if(!x)return;const stg=stageOf(x,q);beat(x,q,stg);
  root.classList.toggle("state-soon",stg==="soon"||stg==="next");
  const $=k=>body.querySelector(`[data-k="${k}"]`);
  $("no").textContent=String(x.num).padStart(2,"0");$("shop").innerHTML=`${esc(Store.shop.name)}<br><span style="opacity:.75;font-weight:500">${esc(svcName(x.svc))}${prefOf(x,q.chairs)!=null&&hasNames()?" · "+esc(t("with_b",{b:chairName(prefOf(x,q.chairs))})):""}</span>`;
  const etaMs=q.eta[x.id]||0,a=q.ahead[x.id]??0,c=chairName(x.chair??0),left=graceLeft(x);
  const msg={wait:["st_wait","st_wait_p"],soon:["st_soon","st_soon_p"],next:["st_next","st_next_p"],called:["st_called","st_called_p"],done:["st_done","st_done_p"],noshow:["st_noshow","st_noshow_p"]}[stg];
  $("st").textContent=t(msg[0]);
  let p=t(msg[1],{c,p:money(svc(x.svc).price)});
  if(stg==="called")p+=" "+(left>0?t("grace_inline",{m:Math.ceil(left/60000)}):t("grace_over_client"));
  if(stg==="noshow")p+=" "+(x.noBlame?t("st_noshow_nob")+" "+t("grace_once"):x.strike?strikeMsg(x.strike,x.blockedUntil):"");
  if(x.delayed&&(stg==="wait"||stg==="soon"||stg==="next"))p=t("st_delayed_p");
  if(x.bumps&&!isHere(x)&&(stg==="wait"||stg==="soon"||stg==="next"))p=t("n_bump_b");
  if(x.pref!=null&&+x.pref<q.chairs&&isOff(+x.pref)&&(stg==="wait"||stg==="soon"||stg==="next"))p=t("off_moved",{b:chairName(+x.pref)});
  $("stp").textContent=p;
  const waitingLike=stg==="wait"||stg==="soon"||stg==="next";
  if(waitingLike){$("eta").textContent=mins(etaMs);$("etal").textContent=t("min");
   const total=Math.max(x.etaAtJoin||0,etaMs,60000);$("arc").style.strokeDashoffset=String(276.5*(etaMs/total));
   const busy=q.inChair.filter(Boolean).length;
   $("ahead").innerHTML=`<span style="font-size:13px;font-weight:700;margin-inline-end:4px">${a} ${t("ahead")}${busy?` · ${busy} ${t("lq_chair")}`:""}</span>`+Array.from({length:busy},()=>'<i class="ch"></i>').join("")+(busy?'<span style="width:2px;height:14px;background:rgba(255,255,255,.4)"></span>':"")+Array.from({length:Math.min(a,8)},()=>"<i></i>").join("")+`<i class="me"></i>`;
  }else if(stg==="called"){$("eta").textContent=(x.chair??0)+1;$("etal").textContent=t("chair");$("arc").style.strokeDashoffset="0";$("ahead").innerHTML=""}
  else{$("eta").textContent=stg==="done"?"✓":"!";$("etal").textContent="";$("arc").style.strokeDashoffset=stg==="done"?"0":"276.5";$("ahead").innerHTML=""}
  const lvl={wait:0,soon:1,next:1,called:2,done:3,noshow:0}[stg];
  $("track").querySelectorAll("div").forEach((d,i)=>{d.className=stg==="done"||i<lvl?"on":i===lvl?"on now":""});
  $("track").hidden=stg==="noshow";
  // absence warning for the client
  const rec=clientRec(x.phone),sw=$("strike");
  if(waitingLike&&rec&&rec.strikes>0){sw.hidden=false;sw.textContent=strikeMsg(rec.strikes,null)+" "+t("cancel_free")}else sw.hidden=true;
  const acts=$("acts");
  const hereBtn=isHere(x)?`<div class="btn ghost block" style="cursor:default;color:var(--ok)">${t("here_ok")}</div>`:`<button class="btn acc block" data-a="here" type="button">${t("here_btn")}</button>`;
  if(waitingLike){acts.innerHTML=hereBtn+(isHere(x)?"":x.onWay?`<div class="btn ghost block" style="cursor:default;color:var(--ok)">${ICON.car} ${t("on_way_ok")}</div>`:`<button class="btn pri block" data-a="way" type="button">${ICON.car} ${t("on_way")}</button>`)+
    `<button class="btn ${cancelArm?"danger":"ghost"} block" data-a="cancel" type="button">${cancelArm?t("cancel_sure"):t("cancel")}</button>`;
   const w=acts.querySelector('[data-a="way"]');if(w)w.onclick=()=>A.onWay(x.id);
   const hb=acts.querySelector('[data-a="here"]');if(hb)hb.onclick=()=>A.here(x.id);
   acts.querySelector('[data-a="cancel"]').onclick=async()=>{if(!cancelArm){cancelArm=true;updateTicket();setTimeout(()=>{cancelArm=false;if(screen==="ticket")updateTicket()},4000);return}cancelArm=false;await A.cancel(x.id);clearMine();update()};
  }else if(stg==="done"||stg==="noshow"){const blocked=x.blockedUntil&&x.blockedUntil>Date.now();acts.innerHTML=blocked?"":`<button class="btn acc block" data-a="new" type="button">${t("new_ticket")}</button>`;const nb=acts.querySelector("button");if(nb)nb.onclick=()=>{clearMine();picked=null;update()}}
  else if(stg==="called"&&!isHere(x)){acts.innerHTML=hereBtn;acts.querySelector('[data-a="here"]').onclick=()=>A.here(x.id)}
  else acts.innerHTML="";
  if(stg==="noshow"&&x.blockedUntil&&x.blockedUntil>Date.now()){acts.innerHTML=`<div class="warnbox bad">${esc(t("blocked_msg",{d:dateStr(x.blockedUntil)}))}</div><button class="btn ghost block" data-a="ok" type="button">OK</button>`;acts.querySelector('[data-a="ok"]').onclick=()=>{clearMine();update()}}
  // whole line, live: chairs then waiting list, own ticket highlighted
  const lc=$("lineCard"); lc.hidden=stg==="done"||stg==="noshow";
  if(!lc.hidden){const num=n=>String(n).padStart(2,"0");let h="";
   q.inChair.forEach((y,i)=>{const me=y&&y.id===x.id;
    h+=y?`<div class="lq-row ${me?"me":""}"><span class="bdg num">${num(y.num)}</span><span class="lbl2">${esc(chairName(i))}${me?" · "+t("lq_you"):""}<small>${esc(svcName(y.svc))}</small></span><span class="tm">${t("lq_chair")}</span></div>`
     :`<div class="lq-row free"><span class="bdg">–</span><span class="lbl2">${esc(chairName(i))}<small>${t("b_free")}</small></span></div>`});
   h+=`<div class="lq-sep">${t("lv_wait")} · ${q.waiting.length}</div>`;
   h+=q.waiting.length?q.waiting.map((y,i)=>{const me=y.id===x.id;return `<div class="lq-row ${me?"me":""}"><span class="bdg num">${num(y.num)}</span><span class="lbl2">${i+1}${i===0?t("lq_first"):t("lq_nth")}${me?" · "+t("lq_you"):""}${isHere(y)?" · "+t("lq_here"):""}<small>${esc(svcName(y.svc))}</small></span><span class="tm num">≈ ${mins(q.eta[y.id])} ${t("min")}</span></div>`}).join(""):`<div class="muted" style="font-size:14px;padding:4px 2px">${t("lq_empty")}</div>`;
   $("lineList").innerHTML=h}
  // alerts
  const nState=ls.get("nobtk-notif",null);
  {const box=$("ios");if(box&&!box.dataset.done){box.dataset.done=1;const c=iosCard("client");if(c){box.style.marginTop="10px";box.appendChild(c)}}}
  $("nst").innerHTML=nState==="system"?`<span class="dot" style="color:var(--ok)"></span>${t("alerts_on")}`:nState?`<span class="dot" style="color:var(--ok)"></span>${t("alerts_app")}`:`<span class="dot" style="color:var(--warn)"></span>${t("alerts_off")}`;
  if(nState!=="system"&&(AN||"Notification" in window)){const b=document.createElement("button");b.className="btn ghost sm";b.type="button";b.style.marginInlineStart="auto";b.textContent=t("enable");b.onclick=async()=>{unlockAudio();let s="app";try{const p=AN?await askAndroidNotify():await Notification.requestPermission();if(p==="granted")s="system"}catch{}ls.set("nobtk-notif",s);if(s==="system"&&alertsWork()){const tid=ls.get(myKey);if(tid)Store.patchTicket(tid,{alertOk:true})}updateTicket()};$("nst").appendChild(b)}
  $("warn").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.m===travelOf(x)));
  $("tnote").textContent=(travelOf(x)===0?t("travel_note0"):t("travel_note",{m:warnMin(x)}))+(isHere(x)?"":" "+t("prio_note"));
  $("det").innerHTML=`<div class="kv"><span>${t("service")}</span><b>${esc(svcName(x.svc))}</b></div><div class="kv"><span>${t("price")}</span><b>${money(svc(x.svc).price)}</b></div><div class="kv"><span>${t("joined")}</span><b class="num">${hhmm(x.created)}</b></div>`;
  // fire each alert once
  if(x.bumps&&ls.get("nobtk-bump-"+key+"-"+x.id,0)<x.bumps){ls.set("nobtk-bump-"+key+"-"+x.id,x.bumps);banner(t("n_bump_t"),t("n_bump_b"),true,x.id);ls.set(firedKey(x),RANK[stg])}
  const fk=firedKey(x),fired=ls.get(fk,-1),r=RANK[stg];
  if(x.delayed&&fired<0&&waitingLike){ls.set(fk,r);banner(t("n_delay_t"),t("st_delayed_p"),true,x.id)}
  else if(r>fired){ls.set(fk,r);
   if(stg==="soon")banner(t("n_soon_t"),t("n_soon_b",{n:a,m:mins(etaMs)}),false,x.id);
   if(stg==="next")banner(t("n_next_t"),t("n_next_b"),false,x.id);
   if(stg==="called")banner(t("n_called_t"),t("n_called_b",{c,g:+Store.shop.grace||5}),true,x.id);
   if(stg==="noshow")banner(t("n_noshow_t"),x.strike?strikeMsg(x.strike,x.blockedUntil):t("st_noshow_p"),true,x.id);
  }
  const h=hist(x.id);$("hist").innerHTML=h.length?h.map(e=>`<div><time class="num">${hhmm(e.ts)}</time><span>${esc(e.title)}</span></div>`).join(""):`<span class="muted" style="font-size:13px">${t("nohist")}</span>`;
  // full-screen "your turn" with countdown
  const dismissed=ls.get("nobtk-ov-"+key+"-"+x.id+(x.delayed?"-d":"")+(x.bumps?"-b"+x.bumps:""),false);
  if(stg==="called"&&!dismissed){if(ov.hidden||!ovTimer){ov.hidden=false;renderOverlay(x);stopOv();ovTimer=setInterval(()=>{const l=graceLeft(x);const cd=ov.querySelector(".cd");if(cd&&l>0)cd.textContent=mmss(l);else if(l<=0){renderOverlay(x);stopOv()}},1000)}}
  else{ov.hidden=true;stopOv()}
 }
 function update(){
  if(!Store.ready){if(screen!=="load"){body.innerHTML=`<div class="loading">${t("connecting")}</div>`;screen="load"}return}
  if(Store.shop.active===false||(subInfo()&&subInfo().exp)||(Store.mode==="live"&&Store.shopExists===false)){if(screen!=="off"){ov.hidden=true;stopOv();body.innerHTML=`<div class="card" style="text-align:center;padding:34px 18px;display:flex;flex-direction:column;gap:8px"><h2 style="font-size:22px">${esc(Store.shopExists===false?"NOBTK":Store.shop.name)}</h2><p class="muted" style="margin:0">${t(Store.shopExists===false?"shop_missing":"shop_off")}</p></div>`;screen="off"}return}
  const id=ls.get(myKey);const x=id&&Q().all.find(y=>y.id===id);
  if(id&&!x){if(Date.now()-mineAt<10000)return;ls.del(myKey)}
  if(x&&x.status!=="cancelled"){if(screen!=="ticket"){renderTicket();screen="ticket";toTop()}updateTicket()}
  else{if(x)clearMine();ov.hidden=true;stopOv();if(screen!=="shop"){const was=screen;renderShop();screen="shop";if(was&&was!=="load")toTop()}updateShop()}
 }
 const off=Store.on(update);const iv=setInterval(update,15000);update();
 return{destroy(){off();clearInterval(iv);stopOv()}};
}

/* ================= Barber view ================= */
function BarberView(root){
 root.className="bv";let src="walkin",dayArm=false,seen=null,noshowArm=null;const bumping=new Set();
 root.innerHTML=`
  <div class="bhead"><h1 data-k="title"></h1><span class="pill" data-k="state"></span><button class="btn ghost sm" data-a="pause" type="button"></button></div>
  <div data-k="iosb"></div>
  <section class="subnote" data-k="subnote" hidden></section>
  <section class="setup" data-k="setup" hidden></section>
  <section class="setup" data-k="wk" hidden></section>
  <div class="stats" data-k="stats"></div>
  <section class="card" data-k="pb" hidden></section>
  <section><div class="lbl" style="margin-bottom:8px">${t("b_chairs")}</div><div class="chairs" data-k="chairs"></div></section>
  <div class="qwrap">
   <section class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:10px;flex-wrap:wrap"><h2 style="font-size:19px">${t("b_queue")} <span class="muted num" data-k="qn"></span></h2><span class="muted" style="font-size:13px" data-k="nf"></span></div><div class="qlist" data-k="q"></div></section>
   <div class="side">
    <form class="card setg" data-k="add" novalidate><h3 style="font-size:17px">${t("b_add")}</h3>
     <button class="btn acc" type="button" data-a="plus1" style="font-size:17px;min-height:52px">${t("b_plus1")}</button><span class="muted" style="font-size:12.5px;margin-top:-4px">${t("b_plus1_h")}</span>
     <div class="srcsw">${["walkin","phone"].map(s=>`<button type="button" class="btn ghost sm" data-src="${s}">${t(s==="walkin"?"b_walkin":"b_phone")}</button>`).join("")}</div>
     <div class="field"><label class="lbl" for="b-nm">${t("name")}</label><input id="b-nm" maxlength="40" placeholder="${t("name_ph")}"></div>
     <div class="field"><label class="lbl" for="b-ph">${t("phone")}</label><input id="b-ph" type="tel" inputmode="tel" maxlength="20" placeholder="06 12 34 56 78"></div>
     <div class="field"><label class="lbl" for="b-svc">${t("service")}</label><select id="b-svc"></select></div>
     <div class="field" data-k="bprefbox" hidden><label class="lbl" for="b-pref">${t("b_pref")}</label><select id="b-pref"></select></div>
     <div class="err" data-k="adderr" hidden></div>
     <button class="btn pri" type="submit">${ICON.plus} ${t("b_add_btn")}</button></form>
    <section class="card setg"><h3 style="font-size:17px">${t("share_t")}</h3><p class="muted" style="margin:0;font-size:13px">${t("share_p")}</p>
     <div class="share"><a class="btn" data-k="shwa" target="_blank" rel="noopener" style="background:#25D366;color:#fff">${t("share_wa")}</a><button class="btn ghost" type="button" data-a="shcopy">${t("share_copy")}</button>${navigator.share?`<button class="btn ghost" type="button" data-a="shmore">${t("share_more")}</button>`:""}</div></section>
    <section class="card setg"><h3 style="font-size:17px">${t("b_abs_t")}</h3><p class="muted" style="margin:0;font-size:13px" data-k="rule"></p><div class="qlist" data-k="abs"></div></section>
    <details class="card set"><summary>${t("b_settings")}<span class="muted">⌄</span></summary><div class="setg">
     <div class="field"><label class="lbl" for="b-shop">${t("b_shopname")}</label><div style="display:flex;gap:6px"><input id="b-shop" maxlength="40"><button class="btn ghost sm" type="button" data-a="saveName">${t("b_save")}</button></div></div>
     <div class="field"><span class="lbl">${t("b_photo")}</span><div class="shopphoto"><span data-k="sph"></span><div style="display:flex;gap:6px;flex-wrap:wrap"><label class="btn ghost sm filebtn">${t("b_photo_add")}<input type="file" accept="image/*" data-a="sphadd"></label><button class="btn ghost sm" type="button" data-a="sphdel" hidden>${t("ph_del")}</button></div></div><span class="muted" style="font-size:12.5px">${t("b_photo_h")}</span></div>
     <div class="field"><span class="lbl">${t("team_t")}</span><div data-k="teamsum" style="font-weight:700"></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost sm" type="button" data-a="teamEdit">${t("team_edit")}</button><button class="btn ghost sm" type="button" data-a="wkEdit">${t("wk_edit")}</button></div></div>
     <div class="field"><span class="lbl">${t("b_svcs")}</span><div class="svced" data-k="svced"></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost sm" type="button" data-a="svcAdd">${t("b_svc_add")}</button><button class="btn pri sm" type="button" data-a="svcSave">${t("b_save")}</button></div></div>
     <div class="field"><span class="lbl">${t("b_hours")}</span><div class="hrs" data-k="hrs"></div><button class="btn ghost sm" type="button" data-a="hrsSave">${t("b_save")}</button></div>
     <label style="display:flex;gap:10px;align-items:center;font-weight:600;font-size:14px"><input type="checkbox" data-k="revhide" style="width:20px;height:20px">${t("b_rev_hide")}</label>
     <label style="display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:14px"><input type="checkbox" data-k="revno" style="width:20px;height:20px;margin-top:2px"><span>${t("b_rev_noonline")}<br><small class="muted" style="font-weight:500">${t("b_rev_noonline_h")}</small></span></label>
     <div class="field"><span class="lbl">${t("b_grace")}</span><div class="stepper" data-k="grace">${[3,5,10].map(n=>`<button type="button" data-n="${n}">${n} ${t("min")}</button>`).join("")}</div></div>
     <div class="field"><span class="lbl">${t("b_blockdays")}</span><div class="stepper" data-k="bdays">${[3,7,14].map(n=>`<button type="button" data-n="${n}">${n} ${t("days")}</button>`).join("")}</div></div>
     <div class="field"><span class="lbl">${t("remote_t")}</span><div class="stepper" data-k="remote">${[0,1,2,3,4].map(n=>`<button type="button" data-n="${n}" aria-label="${n?t("chair")+" "+n:t("remote_off")}">${n?"F"+n:t("remote_off")}</button>`).join("")}</div><span class="muted" style="font-size:12.5px">${t(IOS?"remote_h_ios":"remote_h")}</span></div>
     <button class="btn ghost" type="button" data-a="ex">${t("b_examples")}</button>
     <button class="btn ghost" type="button" data-a="day">${t("b_newday")}</button>
    </div></details>
   </div></div>
  <div class="fdock" data-k="dock"></div>
  <div class="renp" data-k="ren" hidden><div class="card setg"><h3 style="font-size:17px">${t("ren_t")} <span class="muted num" data-k="renno"></span></h3><input data-k="renin" maxlength="40"><div style="display:flex;gap:8px"><button class="btn ghost" type="button" data-a="renNo" style="flex:1">${t("ren_cancel")}</button><button class="btn pri" type="button" data-a="renOk" style="flex:1">${t("ren_ok")}</button></div></div></div>`;
 const $=k=>root.querySelector(`[data-k="${k}"]`);
 {const c=iosCard("barber");if(c)$("iosb").appendChild(c)}const wake=keepAwake();
 const setSrc=s=>{src=s;root.querySelectorAll("[data-src]").forEach(b=>{b.className="btn sm "+(b.dataset.src===s?"pri":"ghost")})};setSrc(src);
 root.querySelectorAll("[data-src]").forEach(b=>b.onclick=()=>setSrc(b.dataset.src));
 $("add").onsubmit=async e=>{e.preventDefault();const nm=root.querySelector("#b-nm"),ph=root.querySelector("#b-ph"),er=$("adderr");if(!nm.value.trim()){nm.focus();return}
  if(ph.value.trim()&&!phoneKey(ph.value)){er.textContent=t("need_phone");er.hidden=false;return}er.hidden=true;
  const pv=root.querySelector("#b-pref").value;await A.join({name:nm.value,phone:ph.value,svcId:root.querySelector("#b-svc").value,src,pref:$("bprefbox").hidden||pv===""?null:+pv});nm.value="";ph.value=""};
 root.querySelector('[data-a="plus1"]').onclick=async()=>{const sl=SERVICES_L();const id=await A.join({name:"",phone:"",svcId:sl[0].id,src:"walkin",pref:null});const x=Store.tickets.find(y=>y.id===id);vibrate(40);toast(t("b_plus1_ok",{n:x?x.num:""}))};
 // client link of this salon, to share
 const clientLink=()=>{const u=new URL("index.html",location.href);u.search="?s="+encodeURIComponent(SHOP_ID);u.hash="client";return u.toString()};
 const shareText=()=>t("share_msg",{s:Store.shop.name})+" "+clientLink();
 root.querySelector('[data-a="shcopy"]').onclick=async()=>{try{await navigator.clipboard.writeText(clientLink());toast(t("share_copied"))}catch{prompt(t("share_copy"),clientLink())}};
 {const m=root.querySelector('[data-a="shmore"]');if(m)m.onclick=()=>navigator.share({title:Store.shop.name,text:t("share_msg",{s:Store.shop.name}),url:clientLink()}).catch(()=>{})}
 // services, prices, hours and barbers: the barber changes them himself
 let svcDraft=null,hrsDraft=null,edInit=false;
 const svcRowsHtml=()=>svcDraft.map((x,i)=>{const r=realMin(x.id);return `<div class="r"><input data-sv="${i}" data-f="name" value="${esc(x.name)}" placeholder="${t("b_svc_name")}" maxlength="40" aria-label="${t("b_svc_name")}"><input data-sv="${i}" data-f="price" type="number" inputmode="numeric" min="0" value="${x.price}" aria-label="${t("b_svc_price")} (${t("dh")})"><input data-sv="${i}" data-f="minutes" type="number" inputmode="numeric" min="5" value="${x.minutes}" aria-label="${t("b_svc_min")} (${t("min")})"><button class="ibtn" type="button" data-svdel="${i}" aria-label="${t("b_remove")}">${ICON.x}</button>${r!=null?`<small>${t("b_svc_real",{m:r})}</small>`:""}</div>`}).join("");
 function drawSvc(){const box=$("svced");box.innerHTML=`<div class="r" style="font-size:11.5px;color:var(--muted);font-weight:700"><span>${t("b_svc_name")}</span><span>${t("b_svc_price")} (${t("dh")})</span><span>${t("min")}</span><span></span></div>`+svcRowsHtml();
  box.querySelectorAll("[data-sv]").forEach(inp=>inp.oninput=()=>{const x=svcDraft[+inp.dataset.sv];x[inp.dataset.f]=inp.dataset.f==="name"?inp.value:+inp.value});
  box.querySelectorAll("[data-svdel]").forEach(b=>b.onclick=()=>{if(svcDraft.length>1){svcDraft.splice(+b.dataset.svdel,1);drawSvc()}})}
 function drawHrs(){const D=t("days7").split(",");$("hrs").innerHTML=hrsDraft.map((h,i)=>`<div class="r"><label><input type="checkbox" data-hr="${i}" data-f="open" ${h.open?"checked":""}>${esc(D[i])}</label>${h.open?`<input type="time" data-hr="${i}" data-f="from" value="${esc(h.from||"09:00")}"><input type="time" data-hr="${i}" data-f="to" value="${esc(h.to||"21:00")}">`:`<span class="muted" style="grid-column:2/-1;font-size:13px">${t("b_closed")}</span>`}</div>`).join("");
  $("hrs").querySelectorAll("[data-hr]").forEach(inp=>inp.onchange=()=>{const h=hrsDraft[+inp.dataset.hr];if(inp.dataset.f==="open"){h.open=inp.checked;drawHrs()}else h[inp.dataset.f]=inp.value})}
 function initEditors(){if(edInit)return;edInit=true;
  svcDraft=SERVICES_L().map(x=>({id:x.id,name:x[lang]||x.fr,price:x.price,minutes:x.min}));drawSvc();
  const D=t("days7").split(",");const h=Array.isArray(Store.shop.hours)&&Store.shop.hours.length>=7?Store.shop.hours:D.map((d,i)=>({day:d,open:i<6,from:"09:00",to:"21:00"}));hrsDraft=h.slice(0,7).map((x,i)=>({day:x.day||D[i],open:!!x.open,from:x.from||"09:00",to:x.to||"21:00"}));drawHrs();
  }
 root.querySelector('[data-a="svcAdd"]').onclick=()=>{svcDraft.push({id:"s"+Date.now().toString(36),name:"",price:50,minutes:20});drawSvc();const l=$("svced").querySelectorAll('[data-f="name"]');l[l.length-1].focus()};
 root.querySelector('[data-a="svcSave"]').onclick=async()=>{const list=svcDraft.filter(x=>String(x.name).trim()).map(x=>({id:x.id,name:String(x.name).trim().slice(0,40),price:Math.max(0,Math.round(+x.price||0)),minutes:Math.max(5,Math.round(+x.minutes||20))}));if(!list.length)return;await Store.patchShop({services:list});toast(t("saved"));drawAddSvc(true)};
 root.querySelector('[data-a="hrsSave"]').onclick=async()=>{await Store.patchShop({hours:hrsDraft.map(x=>({...x}))});toast(t("saved"))};
 // ---- team setup: asked once, changed later from Réglages
 let suOpen=false,suN=null,wkOpen=false,days=[],daysAt=0;
 function drawSub(){const box=$("subnote");const si=subInfo();const nm=Store.shop.name||"";let h="",bad=false;
  const wa=`<a class="btn" href="${esc(nobtkWa(t("sub_wa",{s:nm})))}" target="_blank" rel="noopener">${t("sub_btn")}</a>`;
  if(si&&si.exp){bad=true;h=`<b>${t("sub_exp_t")}</b><p>${t("sub_exp")}</p>${wa}`}
  else if(si&&si.late){bad=true;h=`<b>${t("sub_late_t")}</b><p>${t(si.graceLeft>1?"sub_late":"sub_late1",{d:si.graceLeft})}</p>${wa}`}
  else if(si&&si.left<=5){h=`<b>${t(si.trial?"sub_trial_t":"sub_soon_t",{d:si.date})}</b><p>${t("sub_soon")}</p>${wa}`}
  box.hidden=!h;if(box.dataset.h!==h){box.dataset.h=h;box.innerHTML=h;box.classList.toggle("bad",bad)}}
 function drawSetup(){const box=$("setup");const show=suOpen||(Store.ready&&!Store.shop.setupDone);box.hidden=!show;if(!show)return;
  if(!box.dataset.step)box.dataset.step="1";
  const n0=nCh();
  if(box.dataset.step==="1"){const sig="1|"+n0+"|"+!!Store.shop.setupDone+"|"+maxB();if(box.dataset.sig===sig)return;box.dataset.sig=sig;
   box.innerHTML=`<h2>${t("su_t")}</h2><div class="q">${t("su_q")}</div><div class="opts4">${Array.from({length:Math.max(4,maxB())},(_,i)=>i+1).map(n=>`<button type="button" data-su="${n}" ${n>maxB()?"disabled":""} aria-pressed="${n===n0&&!!Store.shop.setupDone}">${n===1?t("su_solo"):n}<small>${n>maxB()?t("su_up"):n===1?t("su_solo_s"):t("su_n",{n})}</small></button>`).join("")}</div>${maxB()<MAX_CH?`<p class="q" style="font-size:13.5px;font-weight:500;margin:0">${t(maxB()>1?"su_plan":"su_plan1",{n:maxB()})} <a href="${esc(nobtkWa(t("su_wa",{s:Store.shop.name||""})))}" target="_blank" rel="noopener">${t("su_plan_a")}</a></p>`:""}${Store.shop.setupDone?`<button class="btn ghost" type="button" data-a="suClose">${t("su_back")}</button>`:""}`;
   box.querySelectorAll("[data-su]").forEach(b=>b.onclick=async()=>{suN=+b.dataset.su;if(suN===1){await saveTeam(1,[])}else{box.dataset.step="2";box.dataset.sig="";drawSetup()}})}
  else{const sig="2|"+suN;if(box.dataset.sig===sig)return;box.dataset.sig=sig;const cur=Store.shop.barbers||[];
   box.innerHTML=`<h2>${t("su_names")}</h2><p class="muted" style="margin:0">${t("su_names_h")}</p><div class="names">${Array.from({length:suN},(_,i)=>`<input data-sun="${i}" maxlength="24" placeholder="${esc(t("su_name_ph",{i:i+1}))}" value="${esc(cur[i]||"")}">`).join("")}</div><div class="err" data-k="suerr" hidden></div><div class="row2"><button class="btn ghost" type="button" data-a="suBack">${t("su_back")}</button><button class="btn pri" type="button" data-a="suGo">${t("su_go")}</button></div>`;
   box.querySelector('[data-a="suBack"]').onclick=()=>{box.dataset.step="1";box.dataset.sig="";drawSetup()};
   box.querySelector('[data-a="suGo"]').onclick=async()=>{const names=[...box.querySelectorAll("[data-sun]")].map(i=>i.value.trim().slice(0,24));if(names.some(x=>!x)){const e=box.querySelector('[data-k="suerr"]');e.textContent=t("su_need");e.hidden=false;return}await saveTeam(suN,names)}}
  const cl=box.querySelector('[data-a="suClose"]');if(cl)cl.onclick=()=>{suOpen=false;suN=null;box.dataset.step="";box.dataset.sig="";drawSetup()}}
 async function saveTeam(n,names){n=Math.max(1,Math.min(n,maxB()));names=names.slice(0,n);await Store.patchShop({chairs:n,barbers:n>1?names:[],setupDone:true,working:{day:todayKey(),on:Array.from({length:n},()=>true)}});suOpen=false;suN=null;$("setup").dataset.step="";$("setup").dataset.sig="";toast(t("saved"));await A.fill();update()}
 root.querySelector('[data-a="teamEdit"]').onclick=()=>{suOpen=true;suN=null;$("setup").dataset.step="1";$("setup").dataset.sig="";drawSetup();$("setup").scrollIntoView({behavior:"smooth",block:"start"})};
 // ---- each morning: who works today (teams only)
 function drawWk(q){const box=$("wk");const w=Store.shop.working;const ask=q.chairs>1&&Store.shop.setupDone&&(!w||w.day!==todayKey());const show=$("setup").hidden&&(wkOpen||ask);box.hidden=!show;if(!show)return;
  const on=(w&&w.day===todayKey()&&Array.isArray(w.on))?w.on:[];const sig=q.chairs+"|"+JSON.stringify(on)+(Store.shop.barbers||[]).join();if(box.dataset.sig===sig)return;box.dataset.sig=sig;
  box.innerHTML=`<h2>${t("wk_t")}</h2><p class="muted" style="margin:0">${t("wk_h")}</p><div class="wk">${Array.from({length:q.chairs},(_,i)=>`<label><input type="checkbox" data-wk="${i}" ${on[i]===false?"":"checked"}>${esc(chairName(i))}</label>`).join("")}</div><div class="err" data-k="wkerr" hidden></div><button class="btn pri" type="button" data-a="wkGo">${t("wk_ok")}</button>`;
  box.querySelector('[data-a="wkGo"]').onclick=async()=>{const v=[...box.querySelectorAll("[data-wk]")].map(i=>i.checked);if(!v.some(Boolean)){const e=box.querySelector('[data-k="wkerr"]');e.textContent=t("wk_need");e.hidden=false;return}wkOpen=false;box.dataset.sig="";await Store.patchShop({working:{day:todayKey(),on:v}});await A.fill();update()}}
 root.querySelector('[data-a="wkEdit"]').onclick=()=>{wkOpen=true;$("wk").dataset.sig="";update();$("wk").scrollIntoView({behavior:"smooth",block:"start"})};
 // ---- numbers per barber (teams) or for the last 7 days (solo)
 async function refreshDays(){if(!Store.loadDays||Date.now()-daysAt<5*60000)return;daysAt=Date.now();days=await Store.loadDays();update()}
 function drawPb(q){const box=$("pb");const hide=ls.get(revKey,false)&&Date.now()>revPeek;const dh=v=>hide?"•••• "+t("dh"):money(v);const tk=todayKey();const past=days.filter(d=>d.date&&d.date!==tk).slice(0,6);
  const price=x=>x.price??svc(x.svc).price;
  if(q.chairs<=1){const n=q.done.length+past.reduce((a,d)=>a+(d.served||0),0),r=q.done.reduce((a,x)=>a+price(x),0)+past.reduce((a,d)=>a+(d.revenue||0),0);box.hidden=!n;if(n)box.innerHTML=`<div style="font-weight:700">${t(n>1?"wk_solo":"wk_solo1",{n,r:dh(r)})}</div>`;return}
  box.hidden=false;
  const rows=Array.from({length:q.chairs},(_,i)=>{const nm=chairName(i);const d=q.done.filter(x=>x.chair===i);let wn=d.length,wr=d.reduce((a,x)=>a+price(x),0);past.forEach(day=>(day.byBarber||[]).forEach(b=>{if(b&&b.name===nm){wn+=b.served||0;wr+=b.revenue||0}}));
   return `<tr><td>${esc(nm)}${isOff(i)?`<small>${t("off_today")}</small>`:""}</td><td>${t(d.length>1?"pb_cuts":"pb_cut1",{n:d.length})}<small>${dh(d.reduce((a,x)=>a+price(x),0))}</small></td><td>${t(wn>1?"pb_cuts":"pb_cut1",{n:wn})}<small>${dh(wr)}</small></td></tr>`}).join("");
  box.innerHTML=`<h3 style="font-size:17px;margin-bottom:6px">${t("pb_t")}</h3><table class="pbt"><tr><th></th><th>${t("pb_today")}</th><th>${t("pb_week")}</th></tr>${rows}</table>`}

 const revKey="nobtk-hiderev-"+SHOP_ID;let revPeek=0;
 $("revhide").checked=!!ls.get(revKey,false);$("revhide").onchange=e=>{ls.set(revKey,e.target.checked);update()};
 $("revno").onchange=e=>Store.patchShop({noRevenue:e.target.checked});
 let svcSig="",prefSig="";
 function drawAddSvc(force){const l=SERVICES_L();const sig=JSON.stringify(l.map(x=>[x.id,x.fr,x.price]));if(!force&&sig===svcSig)return;svcSig=sig;const sel=root.querySelector("#b-svc"),v=sel.value;sel.innerHTML=l.map(x=>`<option value="${x.id}">${esc(x[lang]||x.fr)} · ${money(x.price)}</option>`).join("");if(l.some(x=>x.id===v))sel.value=v}
 function drawAddPref(n){const show=hasNames()&&n>1;$("bprefbox").hidden=!show;if(!show)return;const sig=n+JSON.stringify(Store.shop.barbers||[])+JSON.stringify(Store.shop.working||null);if(sig===prefSig)return;prefSig=sig;const sel=root.querySelector("#b-pref"),v=sel.value;sel.innerHTML=`<option value="">${t("pref_any")}</option>`+Array.from({length:n},(_,i)=>isOff(i)?"":`<option value="${i}">${esc(chairName(i))}</option>`).join("");sel.value=v}
 let autoDay=false,renId=null;
 function openRen(id){const x=Store.tickets.find(y=>y.id===id);if(!x)return;renId=id;$("renno").textContent="· N°"+x.num;const i=$("renin");i.value=x.name||"";$("ren").hidden=false;setTimeout(()=>{i.focus();i.select()},30)}
 const closeRen=()=>{renId=null;$("ren").hidden=true};
 root.querySelector('[data-a="renNo"]').onclick=closeRen;
 const doRen=async()=>{const v=$("renin").value.trim().slice(0,40);if(renId&&v)await Store.patchTicket(renId,{name:v});closeRen()};
 root.querySelector('[data-a="renOk"]').onclick=doRen;$("renin").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();doRen()}if(e.key==="Escape")closeRen()};
 root.querySelector('[data-a="pause"]').onclick=()=>Store.patchShop({paused:!Store.shop.paused});
 root.querySelector('[data-a="saveName"]').onclick=async()=>{const v=root.querySelector("#b-shop").value.trim();if(v){await Store.patchShop({name:v});toast(t("saved"))}};
 root.querySelector('[data-a="sphadd"]').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f)return;try{const u=await window.NOBTK_IMG(f,320,.8);await Store.patchShop({photo:u});toast(t("b_photo_saved"))}catch(x){toast(t("photo_err"))}};
 root.querySelector('[data-a="sphdel"]').onclick=()=>Store.patchShop({photo:""});
 $("grace").querySelectorAll("button").forEach(b=>b.onclick=()=>Store.patchShop({grace:+b.dataset.n}));
 $("bdays").querySelectorAll("button").forEach(b=>b.onclick=()=>Store.patchShop({blockDays:+b.dataset.n}));
 root.querySelector('[data-a="ex"]').onclick=()=>A.examples();
 const dayBtn=root.querySelector('[data-a="day"]');
 dayBtn.onclick=async()=>{if(!dayArm){dayArm=true;dayBtn.className="btn danger";dayBtn.textContent=t("b_newday_sure");setTimeout(()=>{dayArm=false;dayBtn.className="btn ghost";dayBtn.textContent=t("b_newday")},4000);return}dayArm=false;dayBtn.className="btn ghost";dayBtn.textContent=t("b_newday");await A.newDay()};
 let nameInit=false,undo=null,undoT=null,dockHtml="";const locks=new Set();
 const remoteKey="nobtk-remote-"+SHOP_ID;let remote=+ls.get(remoteKey,0)||0;
 const native=()=>window.NobtkAndroid&&window.NobtkAndroid.setRemote;
 const setRemote=n=>{remote=n;ls.set(remoteKey,n);try{if(native())window.NobtkAndroid.setRemote(!!n)}catch{}};
 setRemote(remote);
 async function finishId(id){
  if(!id||locks.has(id))return;const x=Store.tickets.find(y=>y.id===id);if(!x||!inChairSt(x))return;
  const ck="c"+x.chair;if(locks.has(ck))return;
  locks.add(id);locks.add(ck);setTimeout(()=>{locks.delete(id);locks.delete(ck)},2500);noshowArm=null;
  vibrate(70);chime(false);
  const chair=x.chair;await A.finish(id);const nx=Q().inChair[chair];
  undo={id,num:x.num,name:x.name,chair,nextId:nx?nx.id:null};clearTimeout(undoT);undoT=setTimeout(()=>{undo=null;update()},8000);update()}
 const finishChair=i=>{const x=Q().inChair[i];if(x)finishId(x.id)};
 async function undoLast(){if(!undo)return;const u=undo;undo=null;clearTimeout(undoT);locks.delete(u.id);locks.delete("c"+u.chair);vibrate([40,60,40]);await A.undoFinish(u.id,u.chair,u.nextId);toast(t("undone",{n:u.num,c:chairName(u.chair)}));update()}
 // the big always-visible Terminé bar (rebuilt only when it changes, so a tap is never lost)
 function renderDock(q){
  const occ=q.inChair.map((x,i)=>x?{x,i}:null).filter(Boolean);const nx=q.waiting[0];
  const h=(undo?`<div class="fundo"><span>✓ ${esc(t("undo_msg",{n:undo.num,name:undo.name}))}</span><button type="button" data-undo="1">${t("undo")}</button></div>`:"")+
   (occ.length?`<div class="fgrid">${occ.map(({x,i})=>{return `<button class="fbtn" type="button" data-fin="${x.id}"><b>✓ ${t("b_done")}</b><span>${esc(t("fin_sub",{c:chairName(i),n:x.num,name:x.name}))}</span><i>${nx?esc(t("fin_next",{n:nx.num})):t("fin_nonext")}</i></button>`}).join("")}</div>`:"");
  if(h!==dockHtml){dockHtml=h;$("dock").innerHTML=h}}
 root.addEventListener("click",e=>{const f=e.target.closest("[data-fin]");if(f){e.preventDefault();finishId(f.dataset.fin);return}if(e.target.closest("[data-undo]"))undoLast()});
 $("remote").querySelectorAll("button").forEach(b=>b.onclick=()=>{setRemote(+b.dataset.n);update()});
 // Bluetooth button, volume keys (from the Android app) and keyboard
 const onKey=k=>{if(k==="undo")return undoLast();const c=remote||1;if(k==="fin")return finishChair(c-1);if(/^[1-9]$/.test(k)&&+k<=Q().chairs)return finishChair(+k-1)};
 window.NOBTK_KEY=k=>{onKey(k==="down"?"undo":"fin")};
 const kd=e=>{const tg=e.target;if(tg&&/^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName))return;if(e.repeat)return;
  if(/^[1-9]$/.test(e.key)){e.preventDefault();onKey(e.key)}
  else if(remote&&["Enter"," ","AudioVolumeUp","MediaPlayPause","PageDown","ArrowRight"].includes(e.key)){e.preventDefault();onKey("fin")}
  else if(remote&&["AudioVolumeDown","PageUp","ArrowLeft","Backspace"].includes(e.key)){e.preventDefault();onKey("undo")}};
 document.addEventListener("keydown",kd);
 const strikeChip=phone=>{const r=clientRec(phone);if(!r||!r.strikes)return"";return `<span class="chip bad">${t("b_strike_chip",{s:r.strikes})}</span>`};
 function update(){
  if(!Store.ready){$("q").innerHTML=`<div class="loading">${t("connecting")}</div>`;return}
  // a new day: yesterday's line is archived by itself, nothing to tap
  if(!autoDay&&Store.tickets.some(isStale)){autoDay=true;A.newDay(true).then(()=>toast(t("auto_day"))).finally(()=>{autoDay=false})}
  initEditors();drawAddSvc();
  const q=Q(),now=Date.now();drawAddPref(q.chairs);
  {const w=$("shwa");if(w)w.href="https://wa.me/?text="+encodeURIComponent(shareText())}
  $("revno").checked=!!Store.shop.noRevenue;
  drawSub();drawSetup();drawWk(q);drawPb(q);refreshDays();
  $("teamsum").textContent=q.chairs>1?Array.from({length:q.chairs},(_,i)=>chairName(i)+(isOff(i)?" ("+t("off_today")+")":"")).join(" · "):t("team_solo");
  root.querySelector('[data-a="wkEdit"]').hidden=q.chairs<=1;
  const cur={};q.all.forEach(x=>cur[x.id]={s:x.status,w:x.onWay});
  const fresh=new Set();
  if(seen){q.all.forEach(x=>{const p=seen[x.id];
   if(!p&&(x.status==="waiting"||inChairSt(x))){fresh.add(x.id);if(x.src==="app"&&!x.ex){toast(t("b_toast_new",{n:x.num,name:x.name}));chime(false)}}
   else if(p){if(!p.w&&x.onWay&&x.status!=="done"){toast(t("b_toast_way",{n:x.num,name:x.name}))}
    if(p.s!=="cancelled"&&x.status==="cancelled"&&!x.byShop){toast(t("b_toast_cancel",{n:x.num,name:x.name}))}}})}
  seen=cur;
  q.inChair.forEach(x=>{if(x&&!isHere(x)&&!bumping.has(x.id)&&now-(x.startedAt||now)>graceMs()){const nx=q.waiting.find(y=>isHere(y)&&prefOk(y,x.chair,q.chairs));if(nx){bumping.add(x.id);toast(t("b_toast_bump",{n:x.num,name:x.name,m:nx.num}));A.bump(x.id)}}});
  {const ok=okPhoto(Store.shop.photo),box=$("sph"),k=ok?Store.shop.photo.length+Store.shop.photo.slice(-24):"none";if(box&&box.dataset.ph!==k){box.dataset.ph=k;box.innerHTML=ok?`<img src="${Store.shop.photo}" alt="">`:`<span class="ini">${esc((Store.shop.name||"?").charAt(0).toUpperCase())}</span>`;root.querySelector('[data-a="sphdel"]').hidden=!ok}}
  $("title").textContent=Store.shop.name;if(!nameInit){root.querySelector("#b-shop").value=Store.shop.name;nameInit=true}
  $("state").className="pill "+(Store.shop.paused?"paused":"live");$("state").innerHTML=`<span class="dot"></span>${Store.shop.paused?t("paused"):t("open")}`;
  root.querySelector('[data-a="pause"]').innerHTML=Store.shop.paused?`${ICON.play} ${t("b_resume")}`:`${ICON.pause} ${t("b_pause")}`;
  const rev=q.done.reduce((s,x)=>s+(x.price??svc(x.svc).price),0);
  const durs=q.done.filter(x=>x.startedAt&&x.doneAt).map(x=>(x.doneAt-x.startedAt)/60000);
  const avg=durs.length?Math.round(durs.reduce((a,b)=>a+b,0)/durs.length):null;
  $("stats").innerHTML=`<div class="stat"><b class="num">${q.done.length}</b><span>${t("b_served")}</span></div><div class="stat ${ls.get(revKey,false)?"revh":""}" data-a="revpeek"><b class="num">${ls.get(revKey,false)&&Date.now()>revPeek?"•••• "+t("dh"):money(rev)}</b><span>${t("b_rev")}${ls.get(revKey,false)&&Date.now()>revPeek?" · "+t("b_rev_show"):""}</span></div><div class="stat"><b class="num">${avg==null?"–":avg+" "+t("min")}</b><span>${t("b_avg")}</span></div><div class="stat"><b class="num">${q.noshow.length}</b><span>${t("b_noshow")}</span></div>`;
  $("chairs").innerHTML=q.inChair.map((x,i)=>{
   if(!x&&isOff(i))return `<div class="chair"><div class="chair-h"><span class="lbl">${ICON.chair} ${esc(chairName(i))}</span><span class="chip off">${t("off_today")}</span></div><div class="who"><div class="badge free">–</div><div><b>${t("off_today")}</b></div></div></div>`;
   const bpBtn=q.chairs>1?`<button class="btn ghost sm" data-bp="${i}" type="button" style="padding:5px 10px">${isBreak(i)?ICON.play+" "+t("bp_resume"):ICON.pause+" "+t("bp_pause")}</button>`:"";
   if(!x&&isBreak(i))return `<div class="chair"><div class="chair-h"><span class="lbl">${ICON.chair} ${esc(chairName(i))}</span>${bpBtn}</div><div class="who"><div class="badge free">–</div><div><b>${t("bp_on")}</b></div></div></div>`;
   if(!x)return `<div class="chair"><div class="chair-h"><span class="lbl">${ICON.chair} ${esc(chairName(i))}</span><span style="display:flex;gap:6px;align-items:center"><span class="chip">${t("b_free")}</span>${bpBtn}</span></div><div class="who"><div class="badge free">–</div><div><b>${t("b_free")}</b><span>${t("b_auto")}</span></div></div>${q.waiting.length?`<div class="acts"><button class="btn acc" data-fill="1" type="button">${t("b_fill")}</button></div>`:""}</div>`;
   const el=mins(now-(x.startedAt||now)),d=durMin(x.svc),pct=Math.min(100,el/d*100);
   const gl=(x.startedAt||now)+graceMs()-now;
   const hereNow=isHere(x);
   const gchip=hereNow?"":(gl>0?`<span class="chip ph num">${t("b_not_here")} · ${mmss(gl)}</span>`:`<span class="chip bad">${t("b_not_here")}</span>`);
   const arm=noshowArm===x.id;
   return `<div class="chair st-chair"><div class="chair-h"><span class="lbl">${ICON.chair} ${esc(chairName(i))}</span><span style="display:flex;gap:6px;align-items:center">${isBreak(i)?`<span class="chip ph">${t("bp_on")}</span>`:""}${gchip||`<span class="chip app">${t("tr3")}</span>`}${bpBtn}</span></div>
    <div class="who"><div class="badge num">${x.num}</div>${cav(x)}<div style="min-width:0"><b>${esc(x.name)} <button class="renb" type="button" data-ren="${x.id}" aria-label="${t("ren_btn")}">✎</button> ${strikeChip(x.phone)}</b><span>${esc(svcName(x.svc))} · ${money(svc(x.svc).price)}${x.onWay?" · "+t("b_onway"):""}</span></div></div>
    <div><div class="bar ${el>d?"over":""}"><i style="width:${pct}%"></i></div><div class="muted num" style="font-size:12.5px;margin-top:4px">${t("b_since",{m:el,d})}</div></div>
    <div class="acts"><button class="btn okb" data-fin="${x.id}" type="button" style="flex-basis:100%">${t("b_done")}</button>
     ${hereNow?"":waBtn(x,true)+`<button class="btn ghost sm" data-here="${x.id}" type="button">${t("b_here")}</button>`}${arm?`<button class="btn ghost sm" data-delay="${x.id}" type="button" ${x.delayed||!q.waiting.length?"disabled":""}>${t("b_delay")}</button><button class="btn danger sm" data-abs="${x.id}" type="button">${t("b_absent_confirm")}</button>`
      :`<button class="btn ghost sm" data-nsarm="${x.id}" type="button">${t("b_notcome")}</button>`}</div></div>`}).join("");
  $("qn").textContent=q.waiting.length?`· ${q.waiting.length}`:"";
  $("nf").textContent=Store.shop.paused?t("paused"):`${t("b_next_free")} ≈ ${mins(q.nextFree)} ${t("min")}`;
  $("q").innerHTML=q.waiting.length?q.waiting.map((x,i)=>{const srcChip=x.src==="app"?`<span class="chip app">${t("b_app")}</span>`:x.src==="phone"?`<span class="chip ph">${t("b_phone")}</span>`:`<span class="chip">${t("b_walkin")}</span>`;
    return `<div class="qrow ${fresh.has(x.id)?"fresh":""}"><div class="badge sm num">${x.num}</div>${cav(x,true)}<div class="info"><b>${esc(x.name)} <button class="renb" type="button" data-ren="${x.id}" aria-label="${t("ren_btn")}">✎</button> ${srcChip}${x.travel===0||x.arrived?`<span class="chip way">${t("lq_here")}</span>`:x.onWay?`<span class="chip way">${x.travel?t("b_arrive",{t:hhmm((x.onWayAt||now)+x.travel*60000)}):t("b_onway")}</span>`:x.travel?`<span class="chip">${t("b_travel_at",{m:x.travel})}</span>`:""}${x.delayed?`<span class="chip ph">${t("b_delayed_chip")}</span>`:""}${prefOf(x,q.chairs)!=null&&hasNames()?`<span class="chip app">${esc(t("b_pref_chip",{b:chairName(prefOf(x,q.chairs))}))}</span>`:""}${strikeChip(x.phone)}</b><span>${esc(svcName(x.svc))} · ${t("b_waited",{m:mins(now-x.created)})}</span></div><div class="eta"><b class="num">≈ ${mins(q.eta[x.id])} ${t("min")}</b>${hhmm(now+q.eta[x.id])}</div>
     ${isHere(x)?"":waBtn(x,false)+`<button class="btn ghost sm" data-here="${x.id}" type="button" style="padding:7px 10px;flex:none">${t("b_here")}</button>`}<button class="ibtn" data-up="${x.id}" ${i===0?"disabled style='opacity:.3'":""} title="${t("b_up")}" aria-label="${t("b_up")}" type="button">${ICON.up}</button><button class="ibtn" data-rm="${x.id}" title="${t("b_remove")}" aria-label="${t("b_remove")}" type="button">${ICON.x}</button></div>`}).join("")
   :`<div class="empty">${ICON.users}<div>${t("b_empty")}</div><button class="btn ghost sm" data-a="ex2" type="button">${t("b_examples")}</button></div>`;
  // absences list
  $("rule").textContent=t("b_rule",{g:+Store.shop.grace||5,d:blockDays()});
  const abs=Store.clients.map(c=>({...c,...(clientRec(c.id)||{})})).filter(c=>c.strikes>0).sort((a,b)=>(b.strikes-a.strikes)||((b.lastNoShow||0)-(a.lastNoShow||0)));
  $("abs").innerHTML=abs.length?abs.map(c=>{const blocked=c.blockedUntil&&c.blockedUntil>now;return `<div class="qrow"><div class="info"><b>${esc(c.name||c.id)} <span class="chip ${blocked?"bad":"ph"}">${blocked?t("b_blocked"):t("b_strike_chip",{s:c.strikes})}</span></b><span class="num">${esc(c.id)}${blocked?" · "+t("b_until",{d:dateStr(c.blockedUntil)}):""}</span></div><button class="btn ghost sm" data-forgive="${esc(c.id)}" type="button">${t("b_forgive")}</button></div>`}).join("")
   :`<div class="muted" style="font-size:13px;padding:6px 0">${t("b_abs_none")}</div>`;
  $("grace").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===(+Store.shop.grace||5)));
  $("bdays").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===blockDays()));
  root.querySelectorAll("[data-fill]").forEach(b=>b.onclick=()=>A.fill());
  root.querySelectorAll("[data-bp]").forEach(b=>b.onclick=async()=>{const i=+b.dataset.bp;const cur=Array.from({length:q.chairs},(_,j)=>isBreak(j));cur[i]=!cur[i];await Store.patchShop({bpause:cur});await A.fill()});
  root.querySelectorAll("[data-ren]").forEach(b=>b.onclick=()=>openRen(b.dataset.ren));
  root.querySelectorAll("[data-wa]").forEach(a=>a.onclick=()=>{Store.patchTicket(a.dataset.wa,{waAt:Date.now()})});
  renderDock(q);
  $("remote").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===remote));
  root.querySelectorAll("[data-nsarm]").forEach(b=>b.onclick=()=>{noshowArm=b.dataset.nsarm;update();setTimeout(()=>{if(noshowArm===b.dataset.nsarm){noshowArm=null;update()}},8000)});
  root.querySelectorAll("[data-abs]").forEach(b=>b.onclick=async()=>{noshowArm=null;const x=Store.tickets.find(y=>y.id===b.dataset.abs);const r=await A.absent(b.dataset.abs);if(r==="noblame"&&x)toast(t("b_grace_used",{n:x.num}))});
  {const rp=root.querySelector('[data-a="revpeek"]');if(rp&&ls.get(revKey,false))rp.onclick=()=>{revPeek=Date.now()+5000;update();setTimeout(update,5100)}}
  root.querySelectorAll("[data-delay]").forEach(b=>b.onclick=()=>{noshowArm=null;A.delay(b.dataset.delay)});
  root.querySelectorAll("[data-up]").forEach(b=>b.onclick=()=>A.up(b.dataset.up));
  root.querySelectorAll("[data-here]").forEach(b=>b.onclick=()=>A.here(b.dataset.here));
  root.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>A.cancel(b.dataset.rm,true));
  root.querySelectorAll("[data-forgive]").forEach(b=>b.onclick=()=>A.forgive(b.dataset.forgive));
  const ex2=root.querySelector('[data-a="ex2"]');if(ex2)ex2.onclick=()=>A.examples();
 }
 // Clients can't seat themselves: when one joins, arrives or cancels, this phone fills the free chairs.
 let seatT=null;const seat=()=>{clearTimeout(seatT);seatT=setTimeout(async()=>{if(!Store.ready||!Store.staff||Store.busy||Store.readonly)return;const q=Q();if(q.waiting.length&&q.inChair.some((x,i)=>!x&&!isOff(i)&&!isBreak(i)))await A.fill()},700)};
 const offSeat=Store.on(seat);
 const off=Store.on(update);const iv=setInterval(update,5000);update();
 // tells the owner's dashboard that this shop is working right now
 const beat=()=>{if(Store.mode==="live"&&Store.ready&&Store.shopExists&&!Store.readonly)Store.patchShop({lastSeen:Date.now()})};
 const hb=setInterval(beat,60000);const hb0=setTimeout(beat,3000);
 return{destroy(){offSeat();clearTimeout(seatT);off();wake();clearInterval(iv);clearInterval(hb);clearTimeout(hb0);clearTimeout(undoT);document.removeEventListener("keydown",kd);if(window.NOBTK_KEY)delete window.NOBTK_KEY;try{if(native())window.NobtkAndroid.setRemote(false)}catch{}}};
}

/* ================= Screen (TV) ================= */
function ScreenView(root){
 let lastCalled={};
 function update(){
  if(!Store.ready){root.innerHTML=`<div class="loading">${t("connecting")}</div>`;return}
  const q=Q();const blink=new Set();
  q.inChair.forEach((x,i)=>{if(x&&lastCalled[i]!==undefined&&lastCalled[i]!==x.id){blink.add(i);chime(true)}lastCalled[i]=x?x.id:null});
  root.innerHTML=`<div class="tv"><div class="now"><h2>${t("tv_now")}</h2>
   ${q.inChair.map((x,i)=>`<div class="tvchair ${blink.has(i)?"called":""}"><div class="n num ${x?"":"free"}">${x?String(x.num).padStart(2,"0"):"–"}</div><div><b>${esc(chairName(i))}</b><span>${x?esc(x.name):t("b_free")}</span></div></div>`).join("")}
   <h2 style="margin-top:8px">${t("tv_next")}</h2><div class="nexts">${q.waiting.slice(0,6).map(x=>`<span class="num">${String(x.num).padStart(2,"0")}</span>`).join("")||`<span style="opacity:.5">–</span>`}</div></div>
   <div class="side2"><div><div class="clock num" data-clock>${hhmm(Date.now())}</div><div style="opacity:.85;margin-top:6px;font-weight:600">${esc(Store.shop.name)}</div></div>
    <div style="font-size:clamp(18px,2vw,24px);font-weight:700"><span class="num">${q.waiting.length}</span> ${t("tv_waiting")}<br><span style="opacity:.85;font-weight:500">${Store.shop.paused?t("paused"):t("tv_new",{m:mins(q.nextFree)})}</span></div>
    <div class="cta"><b>${t("tv_cta")}</b><span>${t("tv_cta2")}</span></div></div></div>`;
 }
 const off=Store.on(update);const iv=setInterval(update,15000);update();
 return{destroy(){off();clearInterval(iv)}};
}

/* ================= Demo ================= */
function DemoView(root){
 root.innerHTML=`<div class="demo"><div><div class="phone"><div class="notch"></div><div class="scr"><div data-k="c"></div></div></div><div class="demo-cap">${t("demo_cap1")}</div></div><div><div class="lbl" style="margin-bottom:10px">${t("demo_cap2")}</div><div data-k="b"></div></div></div>`;
 const c=ClientView(root.querySelector('[data-k="c"]'),"demo",false);const b=BarberView(root.querySelector('[data-k="b"]'));
 return{destroy(){c.destroy();b.destroy()}};
}

/* ================= Shell ================= */
const viewEl=document.getElementById("view");let current=null,currentName=null;
const VIEWS=["client","barber","screen","demo"];
const NC=window.NOBTK_CONFIG||{};
const QS=new URLSearchParams(location.search);
const SHOP_ID=(QS.get("s")||ls.get("nobtk-shop",null)||NC.shopId||"salon-1").trim().toLowerCase();
if(QS.get("s"))ls.set("nobtk-shop",SHOP_ID);
const PILOT=SHOP_ID===(NC.shopId||"salon-1");
// old versions kept the salon code on the phone: forget it
try{Object.keys(localStorage).filter(k=>k==="nobtk-pin"||k==="nobtk-pinpending"||k.startsWith("nobtk-pinhash-")).forEach(k=>localStorage.removeItem(k))}catch{}
const pinOk=()=>Store.staff;
const pend={get(){try{const v=sessionStorage.getItem("nobtk-pend");sessionStorage.removeItem("nobtk-pend");return v}catch{return null}},set(v){try{sessionStorage.setItem("nobtk-pend",v)}catch{}}};
function PinView(root,next){root.className="pin card";root.innerHTML=`<h2 style="font-size:22px">${t("pin_t")}</h2><p class="muted" style="margin:0">${t("pin_p")}</p>
 <label class="field" style="text-align:start"><span class="lbl">${t("pin_shop")}</span><input id="shop-in" class="lang" autocapitalize="none" autocomplete="username" value="${esc(SHOP_ID)}" style="font-size:17px;padding:11px"></label>
 <label class="field" style="text-align:start"><span class="lbl">${t("pin_code")}</span><input id="pin-in" class="lang" type="password" autocapitalize="characters" autocomplete="current-password" maxlength="12" style="font-size:24px;text-align:center;padding:12px"></label>
 <div class="err" hidden></div><button class="btn pri" type="button">${t("pin_btn")}</button>`;
 const btn=root.querySelector("button");
 const err=m=>{const e=root.querySelector(".err");e.textContent=m;e.hidden=false;btn.disabled=false;btn.textContent=t("pin_btn")};
 const MSG={"no-login":"pin_none","auth/too-many-requests":"pin_many","auth/network-request-failed":"pin_net"};
 const tryPin=async v=>{if(!Store.login)return err(t("pin_net"));btn.disabled=true;btn.textContent=t("connecting");
  try{await Store.login(v);ls.set("nobtk-shop",SHOP_ID);ls.set("nobtk-role","barber")}catch(e){err(t(MSG[e&&e.code]||"pin_bad"))}};
 const go=()=>{const id=root.querySelector("#shop-in").value.trim().toLowerCase();const v=root.querySelector("#pin-in").value.trim();if(!v)return err(t("pin_bad"));
  if(id&&id!==SHOP_ID){ls.set("nobtk-shop",id);pend.set(v);location.search="?s="+encodeURIComponent(id);return}
  if(!Store.ready){btn.textContent=t("connecting");return}
  tryPin(v)};
 {const c=iosCard("barber");if(c){c.style.marginTop="6px";c.style.textAlign="start";root.appendChild(c)}}
 btn.onclick=go;root.querySelector("#pin-in").onkeydown=e=>{if(e.key==="Enter")go()};
 const off=Store.on(()=>{if(pinOk())return mount(next);if(!Store.ready||!Store.authReady)return;const p=pend.get();if(p)tryPin(p)});
 return{destroy(){off()}}}
// signed in or out (or code changed by the owner): show the right screen
Store.onStaff=()=>{if(currentName&&currentName!=="client")mount(currentName)};
function mount(name){if(!VIEWS.includes(name))name="client";
 if(name==="client"&&NC.firebase&&!QS.get("s")&&!ls.get("nobtk-shop",null)&&!pinOk()){location.replace("salons.html");return}
 if(current)current.destroy();viewEl.innerHTML="";currentName=name;
 const host=document.createElement("div");viewEl.appendChild(host);
 current=(name!=="client"&&!pinOk())?PinView(host,name):name==="client"?ClientView(host,"main",true):name==="barber"?BarberView(host):name==="screen"?ScreenView(host):DemoView(host);
 document.querySelectorAll("#nav button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===name));
}
function applyLang(){const app=document.getElementById("app");app.setAttribute("dir",lang==="ar"?"rtl":"ltr");app.setAttribute("lang",lang);
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll("#nav button").forEach(b=>b.textContent=t("nav_"+b.dataset.view));
 document.getElementById("langBtn").textContent=lang==="ar"?"FR":"العربية";updateModePill()}
function updateModePill(){const p=document.getElementById("modePill");if(!p)return;p.className="pill"+(Store.mode==="live"?" live":"");p.lastElementChild.textContent=Store.mode==="live"?t("live"):Store.mode==="local"?t("local"):t("connecting")}
document.getElementById("nav").onclick=e=>{const b=e.target.closest("button");if(!b)return;location.hash=b.dataset.view};
document.getElementById("langBtn").onclick=()=>{lang=lang==="ar"?"fr":"ar";ls.set("nobtk-lang",lang);applyLang();mount(currentName)};
window.addEventListener("hashchange",()=>mount(location.hash.slice(1)));
applyLang();mount(location.hash.slice(1));
(function(){const C=window.NOBTK_CONFIG||{};let db=null,au=null;
 try{if(C.firebase&&window.firebase){firebase.initializeApp(C.firebase);db=firebase.firestore();au=firebase.auth()}}catch(e){console.warn(e)}
 if(db&&au)startDb(db,SHOP_ID,au);else startLocal();updateModePill()})();
if("serviceWorker" in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})})}
