// Asma Allah Al Husna Module
class AsmaAllahAlHusna {
  constructor() {
    this.names = [
      {
        arabic: "الله",
        transliteration: "Allah",
        meaning: "الاسم الأعظم الذي تفرد به الحق سبحانه وتعالى وهو أصل الأسماء الحسنى",
        description: "هو الاسم الذي لا يطلق على غير الله سبحانه وتعالى، وهو الاسم الجامع لجميع صفات الكمال",
        quran: "الله لا إله إلا هو الحي القيوم",
        reference: "سورة البقرة: 255"
      },
      {
        arabic: "الرحمن",
        transliteration: "Ar-Rahman",
        meaning: "ذو الرحمة الواسعة التي وسعت كل شيء",
        description: "الذي وسعت رحمته جميع الخلائق في الدنيا، وهي رحمة عامة تشمل المؤمن والكافر",
        quran: "الرحمن على العرش استوى",
        reference: "سورة طه: 5"
      },
      {
        arabic: "الرحيم",
        transliteration: "Ar-Raheem",
        meaning: "ذو الرحمة الخاصة بالمؤمنين يوم القيامة",
        description: "الذي يرحم عباده المؤمنين رحمة خاصة، وهو أرحم بعباده من الوالدة بولدها",
        quran: "وكان بالمؤمنين رحيماً",
        reference: "سورة الأحزاب: 43"
      },
      {
        arabic: "الملك",
        transliteration: "Al-Malik",
        meaning: "المالك لجميع الأشياء المتصرف فيها بلا منازع",
        description: "هو المالك الحقيقي لكل شيء، الذي له الملك الحقيقي الذي لا يزول",
        quran: "فتعالى الله الملك الحق",
        reference: "سورة المؤمنون: 116"
      },
      {
        arabic: "القدوس",
        transliteration: "Al-Quddus",
        meaning: "المنزه عن كل عيب ونقص",
        description: "الطاهر المنزه عن جميع النقائص والعيوب، المقدس المعظم",
        quran: "يسبح لله ما في السماوات وما في الأرض الملك القدوس",
        reference: "سورة الجمعة: 1"
      },
      {
        arabic: "السلام",
        transliteration: "As-Salaam",
        meaning: "السالم من جميع العيوب والنقائص",
        description: "الذي سلم من كل آفة ونقص، وسلم العباد الذين آمنوا به",
        quran: "هو الله الذي لا إله إلا هو الملك القدوس السلام",
        reference: "سورة الحشر: 23"
      },
      {
        arabic: "المؤمن",
        transliteration: "Al-Mu'min",
        meaning: "الذي آمن عباده من ظلمه",
        description: "الذي يؤمن أولياءه من عذابه، ويصدق رسله بالمعجزات",
        quran: "هو الله الذي لا إله إلا هو الملك القدوس السلام المؤمن",
        reference: "سورة الحشر: 23"
      },
      {
        arabic: "المهيمن",
        transliteration: "Al-Muhaymin",
        meaning: "الرقيب الحافظ لكل شيء",
        description: "الشاهد على خلقه بأعمالهم، الحافظ لهم، المطلع على أحوالهم",
        quran: "والله على كل شيء شهيد",
        reference: "سورة المجادلة: 6"
      },
      {
        arabic: "العزيز",
        transliteration: "Al-Azeez",
        meaning: "الغالب الذي لا يُغلب",
        description: "القوي الغالب الذي لا يُقهر، العزيز في انتقامه من أعدائه",
        quran: "وهو العزيز الحكيم",
        reference: "سورة البقرة: 209"
      },
      {
        arabic: "الجبار",
        transliteration: "Al-Jabbar",
        meaning: "الذي يجبر الخلق على ما يريد",
        description: "القاهر الذي دانت له الرقاب، وخضعت له الجبابرة",
        quran: "هو الله الذي لا إله إلا هو الملك القدوس السلام المؤمن المهيمن العزيز الجبار",
        reference: "سورة الحشر: 23"
      },
      {
        arabic: "المتكبر",
        transliteration: "Al-Mutakabbir",
        meaning: "الذي تكبر عن ظلم عباده",
        description: "المتعالي عن صفات الخلق، المتكبر عن كل سوء",
        quran: "سبحان الله عما يشركون",
        reference: "سورة الحشر: 23"
      },
      {
        arabic: "الخالق",
        transliteration: "Al-Khaliq",
        meaning: "الذي أوجد الأشياء من العدم",
        description: "الذي خلق كل شيء فأحسن خلقه، وبدأ خلق الإنسان من طين",
        quran: "الله خالق كل شيء",
        reference: "سورة الزمر: 62"
      },
      {
        arabic: "البارئ",
        transliteration: "Al-Bari'",
        meaning: "الذي برأ الخلق وميز بعضهم من بعض",
        description: "الذي خلق الخلق بريئاً من التفاوت والعيوب",
        quran: "هو الله الخالق البارئ المصور",
        reference: "سورة الحشر: 24"
      },
      {
        arabic: "المصور",
        transliteration: "Al-Musawwir",
        meaning: "الذي صور المخلوقات ورتبها",
        description: "الذي صور جميع الموجودات ورتبها فأعطى كل شيء صورته الخاصة",
        quran: "هو الذي يصوركم في الأرحام كيف يشاء",
        reference: "سورة آل عمران: 6"
      },
      {
        arabic: "الغفار",
        transliteration: "Al-Ghaffar",
        meaning: "الذي يغفر الذنوب مهما كثرت",
        description: "كثير المغفرة لذنوب عباده التائبين إليه",
        quran: "وإني لغفار لمن تاب وآمن وعمل صالحاً ثم اهتدى",
        reference: "سورة طه: 82"
      },
      {
        arabic: "القهار",
        transliteration: "Al-Qahhar",
        meaning: "الغالب لجميع الخلق",
        description: "الذي قهر جميع الخلائق وخضعت له الرقاب",
        quran: "وهو القاهر فوق عباده",
        reference: "سورة الأنعام: 18"
      },
      {
        arabic: "الوهاب",
        transliteration: "Al-Wahhab",
        meaning: "كثير العطاء والهبات",
        description: "الذي يهب العطايا ويجزل المواهب بلا عوض",
        quran: "ربنا لا تزغ قلوبنا بعد إذ هديتنا وهب لنا من لدنك رحمة إنك أنت الوهاب",
        reference: "سورة آل عمران: 8"
      },
      {
        arabic: "الرزاق",
        transliteration: "Ar-Razzaq",
        meaning: "الذي يرزق جميع خلقه",
        description: "الذي يرزق جميع الخلائق ويكفل أقواتهم",
        quran: "إن الله هو الرزاق ذو القوة المتين",
        reference: "سورة الذاريات: 58"
      },
      {
        arabic: "الفتاح",
        transliteration: "Al-Fattah",
        meaning: "الذي يفتح أبواب الرحمة والرزق",
        description: "الذي يفتح على عباده أبواب الخير والبركة",
        quran: "ربنا افتح بيننا وبين قومنا بالحق وأنت خير الفاتحين",
        reference: "سورة الأعراف: 89"
      },
      {
        arabic: "العليم",
        transliteration: "Al-Aleem",
        meaning: "الذي يعلم كل شيء",
        description: "الذي أحاط علمه بجميع الأشياء ظاهرها وباطنها",
        quran: "وهو بكل شيء عليم",
        reference: "سورة البقرة: 29"
      },
      {
        arabic: "القابض",
        transliteration: "Al-Qabid",
        meaning: "الذي يقبض الأرواح والأرزاق",
        description: "الذي يقبض الأرواح عند الموت ويقبض الأرزاق بحكمته",
        quran: "والله يقبض ويبسط",
        reference: "سورة البقرة: 245"
      },
      {
        arabic: "الباسط",
        transliteration: "Al-Basit",
        meaning: "الذي يبسط الرزق لمن يشاء",
        description: "الذي يوسع الرزق على عباده ويبسط لهم في العطاء",
        quran: "والله يقبض ويبسط وإليه ترجعون",
        reference: "سورة البقرة: 245"
      },
      {
        arabic: "الخافض",
        transliteration: "Al-Khafid",
        meaning: "الذي يخفض الجبابرة والمتكبرين",
        description: "الذي يذل أعداءه ويخفض المتكبرين",
        quran: "خافضة رافعة",
        reference: "سورة الواقعة: 3"
      },
      {
        arabic: "الرافع",
        transliteration: "Ar-Rafi'",
        meaning: "الذي يرفع أولياءه والمؤمنين",
        description: "الذي يرفع أولياءه درجات ويعلي شأن المؤمنين",
        quran: "يرفع الله الذين آمنوا منكم والذين أوتوا العلم درجات",
        reference: "سورة المجادلة: 11"
      },
      {
        arabic: "المعز",
        transliteration: "Al-Mu'izz",
        meaning: "الذي يعز من يشاء من عباده",
        description: "الذي يعطي العزة لمن يشاء من خلقه",
        quran: "تعز من تشاء وتذل من تشاء",
        reference: "سورة آل عمران: 26"
      },
      {
        arabic: "المذل",
        transliteration: "Al-Mudhill",
        meaning: "الذي يذل من يشاء من عباده",
        description: "الذي يذل الجبابرة والطغاة والمتكبرين",
        quran: "تعز من تشاء وتذل من تشاء بيدك الخير",
        reference: "سورة آل عمران: 26"
      },
      {
        arabic: "السميع",
        transliteration: "As-Samee'",
        meaning: "الذي يسمع جميع الأصوات",
        description: "الذي يسمع كل شيء، لا تخفى عليه خافية",
        quran: "إن الله سميع بصير",
        reference: "سورة الحج: 75"
      },
      {
        arabic: "البصير",
        transliteration: "Al-Baseer",
        meaning: "الذي يرى كل شيء",
        description: "الذي يرى جميع الأشياء ظاهرها وباطنها، دقيقها وجليلها",
        quran: "وهو السميع البصير",
        reference: "سورة الشورى: 11"
      },
      {
        arabic: "الحكم",
        transliteration: "Al-Hakam",
        meaning: "الذي يحكم بين عباده بالعدل",
        description: "الحاكم العادل الذي لا يجور في حكمه",
        quran: "أفغير الله أبتغي حكماً",
        reference: "سورة الأنعام: 114"
      },
      {
        arabic: "العدل",
        transliteration: "Al-Adl",
        meaning: "الذي لا يظلم أحداً",
        description: "المنزه عن الظلم، الذي يعطي كل ذي حق حقه",
        quran: "وما ربك بظلام للعبيد",
        reference: "سورة فصلت: 46"
      },
      {
        arabic: "اللطيف",
        transliteration: "Al-Lateef",
        meaning: "الذي يلطف بعباده ويرفق بهم",
        description: "الرفيق بعباده، الذي يسوق إليهم المنافع بطريق لا يشعرون به",
        quran: "الله لطيف بعباده",
        reference: "سورة الشورى: 19"
      },
      {
        arabic: "الخبير",
        transliteration: "Al-Khabeer",
        meaning: "الذي يعلم بواطن الأمور",
        description: "العالم ببواطن الأمور وخفاياها",
        quran: "وهو اللطيف الخبير",
        reference: "سورة الملك: 14"
      },
      {
        arabic: "الحليم",
        transliteration: "Al-Haleem",
        meaning: "الذي لا يعجل بالعقوبة",
        description: "الصبور الذي لا يعجل بعقوبة العصاة، بل يمهلهم ليتوبوا",
        quran: "والله غفور حليم",
        reference: "سورة البقرة: 225"
      },
      {
        arabic: "العظيم",
        transliteration: "Al-Azeem",
        meaning: "الذي له العظمة في كل شيء",
        description: "الذي له العظمة المطلقة في ذاته وصفاته وأفعاله",
        quran: "وهو العلي العظيم",
        reference: "سورة البقرة: 255"
      },
      {
        arabic: "الغفور",
        transliteration: "Al-Ghafoor",
        meaning: "الذي يغفر الذنوب",
        description: "الذي يستر ذنوب عباده ويغفرها لهم",
        quran: "وإن الله لغفور رحيم",
        reference: "سورة البقرة: 173"
      },
      {
        arabic: "الشكور",
        transliteration: "Ash-Shakoor",
        meaning: "الذي يشكر القليل من العمل",
        description: "الذي يقبل اليسير من العمل ويعطي عليه الكثير من الثواب",
        quran: "إن ربنا لغفور شكور",
        reference: "سورة فاطر: 34"
      },
      {
        arabic: "العلي",
        transliteration: "Al-Ali",
        meaning: "المتعال في ذاته وقدره",
        description: "الرفيع القدر، المتعال عن صفات الخلق",
        quran: "وهو العلي العظيم",
        reference: "سورة البقرة: 255"
      },
      {
        arabic: "الكبير",
        transliteration: "Al-Kabeer",
        meaning: "العظيم الذي هو أكبر من كل شيء",
        description: "الذي هو أعظم من كل عظيم، وأكبر من كل كبير",
        quran: "ذلك بأن الله هو الحق وأن ما يدعون من دونه هو الباطل وأن الله هو العلي الكبير",
        reference: "سورة الحج: 62"
      },
      {
        arabic: "الحفيظ",
        transliteration: "Al-Hafeez",
        meaning: "الذي يحفظ كل شيء",
        description: "الذي يحفظ أعمال العباد ويحفظ عليهم أحوالهم",
        quran: "وربك على كل شيء حفيظ",
        reference: "سورة سبأ: 21"
      },
      {
        arabic: "المقيت",
        transliteration: "Al-Muqeet",
        meaning: "الذي يعطي كل مخلوق قوته",
        description: "الذي يعطي كل مخلوق ما يحتاجه من القوت والغذاء",
        quran: "وكان الله على كل شيء مقيتاً",
        reference: "سورة النساء: 85"
      },
      {
        arabic: "الحسيب",
        transliteration: "Al-Haseeb",
        meaning: "الذي يحاسب العباد",
        description: "الكافي لعباده، الذي يحاسبهم على أعمالهم",
        quran: "وكفى بالله حسيباً",
        reference: "سورة النساء: 6"
      },
      {
        arabic: "الجليل",
        transliteration: "Al-Jaleel",
        meaning: "ذو الجلال والعظمة",
        description: "العظيم المتصف بنعوت الجلال والكمال",
        quran: "ويبقى وجه ربك ذو الجلال والإكرام",
        reference: "سورة الرحمن: 27"
      },
      {
        arabic: "الكريم",
        transliteration: "Al-Kareem",
        meaning: "الجواد المعطي الذي لا ينفد عطاؤه",
        description: "الجواد الذي يعطي بلا حدود ولا ينقص عطاؤه خزائنه",
        quran: "اقرأ وربك الأكرم",
        reference: "سورة العلق: 3"
      },
      {
        arabic: "الرقيب",
        transliteration: "Ar-Raqeeb",
        meaning: "الذي يراقب أحوال العباد",
        description: "المطلع على السرائر، الرقيب على الضمائر",
        quran: "إن الله كان عليكم رقيباً",
        reference: "سورة النساء: 1"
      },
      {
        arabic: "المجيب",
        transliteration: "Al-Mujeeb",
        meaning: "الذي يجيب دعاء الداعين",
        description: "الذي يجيب دعوة المضطر إذا دعاه",
        quran: "أمن يجيب المضطر إذا دعاه",
        reference: "سورة النمل: 62"
      },
      {
        arabic: "الواسع",
        transliteration: "Al-Wasi'",
        meaning: "الذي وسع كل شيء رحمة وعلماً",
        description: "الذي وسعت رحمته ومغفرته وعلمه كل شيء",
        quran: "والله واسع عليم",
        reference: "سورة البقرة: 115"
      },
      {
        arabic: "الحكيم",
        transliteration: "Al-Hakeem",
        meaning: "الذي يضع الأشياء في مواضعها",
        description: "المحكم لأموره، الذي يدبر الأمور بحكمة بالغة",
        quran: "وهو العزيز الحكيم",
        reference: "سورة البقرة: 209"
      },
      {
        arabic: "الودود",
        transliteration: "Al-Wadood",
        meaning: "الذي يحب عباده الصالحين",
        description: "المحب لعباده المؤمنين، المحبوب في قلوب أوليائه",
        quran: "وهو الغفور الودود",
        reference: "سورة البروج: 14"
      },
      {
        arabic: "المجيد",
        transliteration: "Al-Majeed",
        meaning: "الذي له المجد الكامل",
        description: "الشريف ذاته، الجميل أفعاله، الجزيل عطاؤه",
        quran: "ذو العرش المجيد",
        reference: "سورة البروج: 15"
      },
      {
        arabic: "الباعث",
        transliteration: "Al-Ba'ith",
        meaning: "الذي يبعث الموتى",
        description: "الذي يبعث الموتى يوم القيامة، ويبعث الرسل إلى الأمم",
        quran: "ثم إنكم بعد ذلك لميتون ثم إنكم يوم القيامة تبعثون",
        reference: "سورة المؤمنون: 15-16"
      },
      {
        arabic: "الشهيد",
        transliteration: "Ash-Shaheed",
        meaning: "الذي يشهد كل شيء",
        description: "الحاضر الذي لا يغيب عنه شيء، الشاهد على كل نجوى",
        quran: "وكان الله على كل شيء شهيداً",
        reference: "سورة النساء: 33"
      },
      {
        arabic: "الحق",
        transliteration: "Al-Haqq",
        meaning: "الثابت الذي لا يتغير",
        description: "الثابت الحقيقة، الموجود حقاً، الذي لا شك في وجوده",
        quran: "ذلك بأن الله هو الحق",
        reference: "سورة الحج: 62"
      },
      {
        arabic: "الوكيل",
        transliteration: "Al-Wakeel",
        meaning: "الذي يتوكل عليه العباد",
        description: "الكفيل بأرزاق العباد، الذي يتولى أمورهم",
        quran: "وكفى بالله وكيلاً",
        reference: "سورة النساء: 81"
      },
      {
        arabic: "القوي",
        transliteration: "Al-Qawiyy",
        meaning: "الذي له القوة الكاملة",
        description: "الذي لا يعجزه شيء، ولا يتعب من فعل شيء",
        quran: "إن الله قوي عزيز",
        reference: "سورة الحج: 40"
      },
      {
        arabic: "المتين",
        transliteration: "Al-Mateen",
        meaning: "الذي له القوة المحكمة الثابتة",
        description: "شديد القوة، الذي لا تنقص قوته ولا تحتاج إلى مدد",
        quran: "إن الله هو الرزاق ذو القوة المتين",
        reference: "سورة الذاريات: 58"
      },
      {
        arabic: "الولي",
        transliteration: "Al-Waliyy",
        meaning: "الناصر والمعين",
        description: "المتولي لأمور عباده، الناصر لهم",
        quran: "الله ولي الذين آمنوا",
        reference: "سورة البقرة: 257"
      },
      {
        arabic: "الحميد",
        transliteration: "Al-Hameed",
        meaning: "المستحق للحمد والثناء",
        description: "المحمود على كل حال، المستحق للحمد والثناء",
        quran: "وهو الغني الحميد",
        reference: "سورة لقمان: 26"
      },
      {
        arabic: "المحصي",
        transliteration: "Al-Muhsee",
        meaning: "الذي أحصى كل شيء عدداً",
        description: "الذي أحاط بكل شيء علماً وأحصى كل شيء عدداً",
        quran: "وأحصى كل شيء عدداً",
        reference: "سورة الجن: 28"
      },
      {
        arabic: "المبدئ",
        transliteration: "Al-Mubdi'",
        meaning: "الذي بدأ خلق كل شيء",
        description: "الذي أنشأ الأشياء واخترعها ابتداءً من غير مثال سابق",
        quran: "إنه هو يبدئ ويعيد",
        reference: "سورة البروج: 13"
      },
      {
        arabic: "المعيد",
        transliteration: "Al-Mu'eed",
        meaning: "الذي يعيد الخلق بعد الموت",
        description: "الذي يعيد الخلائق بعد موتها، ويعيد كل شيء إلى ما كان عليه",
        quran: "وهو الذي يبدأ الخلق ثم يعيده",
        reference: "سورة الروم: 27"
      },
      {
        arabic: "المحيي",
        transliteration: "Al-Muhyee",
        meaning: "الذي يحيي الموتى",
        description: "الذي يحيي النفوس بالهداية، ويحيي الأموات بالبعث",
        quran: "وأنه هو أمات وأحيا",
        reference: "سورة النجم: 44"
      },
      {
        arabic: "المميت",
        transliteration: "Al-Mumeet",
        meaning: "الذي يميت الأحياء",
        description: "الذي بيده الموت والحياة، يميت من يشاء ويحيي من يشاء",
        quran: "الذي خلق الموت والحياة",
        reference: "سورة الملك: 2"
      },
      {
        arabic: "الحي",
        transliteration: "Al-Hayy",
        meaning: "الذي له الحياة الكاملة",
        description: "الذي له الحياة الكاملة الأبدية التي لا تقبل الموت",
        quran: "الله لا إله إلا هو الحي القيوم",
        reference: "سورة البقرة: 255"
      },
      {
        arabic: "القيوم",
        transliteration: "Al-Qayyoom",
        meaning: "القائم بنفسه المقيم لغيره",
        description: "القائم بنفسه، المقيم لجميع الموجودات، الذي لا تأخذه سنة ولا نوم",
        quran: "الله لا إله إلا هو الحي القيوم لا تأخذه سنة ولا نوم",
        reference: "سورة البقرة: 255"
      },
      {
        arabic: "الواجد",
        transliteration: "Al-Wajid",
        meaning: "الذي لا يعوزه شيء",
        description: "الذي وجد كل ما يريده ولا يفتقر إلى شيء",
        quran: "ووجدك عائلاً فأغنى",
        reference: "سورة الضحى: 8"
      },
      {
        arabic: "الماجد",
        transliteration: "Al-Majid",
        meaning: "الذي له المجد والشرف",
        description: "الشريف الكريم، الذي له المجد الكامل والشرف التام",
        quran: "ذو العرش المجيد فعال لما يريد",
        reference: "سورة البروج: 15-16"
      },
      {
        arabic: "الواحد",
        transliteration: "Al-Wahid",
        meaning: "المنفرد في ذاته وصفاته",
        description: "المتفرد في ألوهيته وربوبيته، الذي لا شريك له",
        quran: "قل هو الله أحد",
        reference: "سورة الإخلاص: 1"
      },
      {
        arabic: "الأحد",
        transliteration: "Al-Ahad",
        meaning: "الذي لا يقبل التجزئة",
        description: "الذي تفرد بجميع الكمالات، فلا نظير له ولا مثيل",
        quran: "قل هو الله أحد الله الصمد",
        reference: "سورة الإخلاص: 1-2"
      },
      {
        arabic: "الصمد",
        transliteration: "As-Samad",
        meaning: "الذي يُصمد إليه في الحوائج",
        description: "السيد الذي يُقصد في الحوائج، الذي لا جوف له",
        quran: "الله الصمد لم يلد ولم يولد",
        reference: "سورة الإخلاص: 2-3"
      },
      {
        arabic: "القادر",
        transliteration: "Al-Qadir",
        meaning: "الذي له القدرة على كل شيء",
        description: "الذي يقدر على كل ممكن، ولا يعجزه شيء",
        quran: "وهو على كل شيء قدير",
        reference: "سورة البقرة: 20"
      },
      {
        arabic: "المقتدر",
        transliteration: "Al-Muqtadir",
        meaning: "الذي له القدرة التامة",
        description: "البالغ في القدرة إلى الغاية التي لا غاية وراءها",
        quran: "في مقعد صدق عند مليك مقتدر",
        reference: "سورة القمر: 55"
      },
      {
        arabic: "المقدم",
        transliteration: "Al-Muqaddim",
        meaning: "الذي يقدم من يشاء",
        description: "الذي يقدم الأشياء ويضعها في مواضعها المناسبة",
        quran: "وما تقدموا لأنفسكم من خير تجدوه عند الله",
        reference: "سورة البقرة: 110"
      },
      {
        arabic: "المؤخر",
        transliteration: "Al-Mu'akhkhir",
        meaning: "الذي يؤخر من يشاء",
        description: "الذي يؤخر الأشياء فيضعها في مواضعها المقدرة لها",
        quran: "ولولا كلمة سبقت من ربك لكان لزاماً وأجل مسمى",
        reference: "سورة طه: 129"
      },
      {
        arabic: "الأول",
        transliteration: "Al-Awwal",
        meaning: "الذي ليس قبله شيء",
        description: "السابق للأشياء كلها، الذي لا ابتداء لوجوده",
        quran: "هو الأول والآخر والظاهر والباطن",
        reference: "سورة الحديد: 3"
      },
      {
        arabic: "الآخر",
        transliteration: "Al-Akhir",
        meaning: "الذي ليس بعده شيء",
        description: "الباقي بعد فناء خلقه، الذي لا نهاية لوجوده",
        quran: "هو الأول والآخر والظاهر والباطن وهو بكل شيء عليم",
        reference: "سورة الحديد: 3"
      },
      {
        arabic: "الظاهر",
        transliteration: "Az-Zahir",
        meaning: "الذي ظهر فوق كل شيء وعلا",
        description: "العالي فوق جميع مخلوقاته، الظاهر وجوده لكل عاقل",
        quran: "وهو الظاهر والباطن وهو بكل شيء عليم",
        reference: "سورة الحديد: 3"
      },
      {
        arabic: "الباطن",
        transliteration: "Al-Batin",
        meaning: "الذي بطن فهو أقرب إلى كل شيء",
        description: "العالم ببواطن الأمور وخفاياها، القريب من كل شيء",
        quran: "ونحن أقرب إليه من حبل الوريد",
        reference: "سورة ق: 16"
      },
      {
        arabic: "الوالي",
        transliteration: "Al-Wali",
        meaning: "المالك للأشياء المتولي لها",
        description: "المتولي لأمور الخلق، المالك لهم، الحاكم عليهم",
        quran: "أنت وليي في الدنيا والآخرة",
        reference: "سورة يوسف: 101"
      },
      {
        arabic: "المتعالي",
        transliteration: "Al-Muta'ali",
        meaning: "المتنزه عن صفات الخلق",
        description: "المتعالي عن جميع النقائص، المتنزه عن مشابهة الحوادث",
        quran: "عالم الغيب والشهادة الكبير المتعال",
        reference: "سورة الرعد: 9"
      },
      {
        arabic: "البر",
        transliteration: "Al-Barr",
        meaning: "المحسن إلى عباده",
        description: "العطوف على عباده بالإحسان والبر واللطف",
        quran: "إنا كنا من قبل ندعوه إنه هو البر الرحيم",
        reference: "سورة الطور: 28"
      },
      {
        arabic: "التواب",
        transliteration: "At-Tawwab",
        meaning: "الذي يتوب على عباده",
        description: "الذي يوفق عباده للتوبة ثم يقبل توبتهم",
        quran: "وهو التواب الرحيم",
        reference: "سورة البقرة: 37"
      },
      {
        arabic: "المنتقم",
        transliteration: "Al-Muntaqim",
        meaning: "الذي ينتقم من أعدائه",
        description: "الذي يعاقب من عصاه وتمرد على أوامره",
        quran: "والله عزيز ذو انتقام",
        reference: "سورة آل عمران: 4"
      },
      {
        arabic: "العفو",
        transliteration: "Al-Afuww",
        meaning: "الذي يعفو عن السيئات",
        description: "الذي يمحو السيئات ويتجاوز عن المعاصي",
        quran: "إن الله كان عفواً غفوراً",
        reference: "سورة النساء: 43"
      },
      {
        arabic: "الرؤوف",
        transliteration: "Ar-Ra'oof",
        meaning: "الذي رأفته أبلغ من الرحمة",
        description: "شديد الرحمة والعطف والحنان على عباده",
        quran: "إن الله بالناس لرؤوف رحيم",
        reference: "سورة البقرة: 143"
      },
      {
        arabic: "مالك الملك",
        transliteration: "Malik Al-Mulk",
        meaning: "المالك لجميع الممالك",
        description: "المالك الحقيقي لجميع الممالك والأملاك",
        quran: "قل اللهم مالك الملك تؤتي الملك من تشاء",
        reference: "سورة آل عمران: 26"
      },
      {
        arabic: "ذو الجلال والإكرام",
        transliteration: "Dhul-Jalali wal-Ikram",
        meaning: "صاحب العظمة والكرم",
        description: "المتصف بالجلال والعظمة والإكرام والكرم",
        quran: "ويبقى وجه ربك ذو الجلال والإكرام",
        reference: "سورة الرحمن: 27"
      },
      {
        arabic: "المقسط",
        transliteration: "Al-Muqsit",
        meaning: "العادل في حكمه",
        description: "الذي يعطي كل ذي حق حقه بالعدل",
        quran: "إن الله يحب المقسطين",
        reference: "سورة الحجرات: 9"
      },
      {
        arabic: "الجامع",
        transliteration: "Al-Jami'",
        meaning: "الذي يجمع الخلائق",
        description: "الذي يجمع الأشياء المتفرقة، ويجمع الخلق يوم القيامة",
        quran: "ربنا إنك جامع الناس ليوم لا ريب فيه",
        reference: "سورة آل عمران: 9"
      },
      {
        arabic: "الغني",
        transliteration: "Al-Ghaniyy",
        meaning: "الذي لا يحتاج إلى أحد",
        description: "المستغني عن جميع الخلق، الذي لا يحتاج إلى شيء",
        quran: "والله هو الغني الحميد",
        reference: "سورة لقمان: 26"
      },
      {
        arabic: "المغني",
        transliteration: "Al-Mughni",
        meaning: "الذي يغني من يشاء من عباده",
        description: "الذي يغني عباده ويكفيهم، ويجعلهم في غنى عن غيره",
        quran: "وأنه هو أغنى وأقنى",
        reference: "سورة النجم: 48"
      },
      {
        arabic: "المانع",
        transliteration: "Al-Mani'",
        meaning: "الذي يمنع من يشاء",
        description: "الذي يمنع أولياءه من المعاصي، ويمنع أعداءه من رحمته",
        quran: "ما يفتح الله للناس من رحمة فلا ممسك لها وما يمسك فلا مرسل له من بعده",
        reference: "سورة فاطر: 2"
      },
      {
        arabic: "الضار",
        transliteration: "Ad-Darr",
        meaning: "الذي يقدر الضر على من يشاء",
        description: "الذي بيده الضر والنفع، لا يضر أحد إلا بإذنه",
        quran: "وإن يمسسك الله بضر فلا كاشف له إلا هو",
        reference: "سورة الأنعام: 17"
      },
      {
        arabic: "النافع",
        transliteration: "An-Nafi'",
        meaning: "الذي ينفع من يشاء",
        description: "الذي بيده النفع والضر، ينفع من يشاء من عباده",
        quran: "وإن يردك بخير فلا راد لفضله",
        reference: "سورة يونس: 107"
      },
      {
        arabic: "النور",
        transliteration: "An-Noor",
        meaning: "الذي يهدي بنوره",
        description: "الذي أنار بنوره السماوات والأرض، وهدى به عباده",
        quran: "الله نور السماوات والأرض",
        reference: "سورة النور: 35"
      },
      {
        arabic: "الهادي",
        transliteration: "Al-Hadi",
        meaning: "الذي يهدي من يشاء",
        description: "الذي يهدي عباده إلى الصراط المستقيم",
        quran: "وإن الله لهاد الذين آمنوا إلى صراط مستقيم",
        reference: "سورة الحج: 54"
      },
      {
        arabic: "البديع",
        transliteration: "Al-Badee'",
        meaning: "الذي أبدع كل شيء",
        description: "الذي أوجد الأشياء على غير مثال سابق",
        quran: "بديع السماوات والأرض",
        reference: "سورة البقرة: 117"
      },
      {
        arabic: "الباقي",
        transliteration: "Al-Baqi",
        meaning: "الدائم الذي لا يفنى",
        description: "الذي يبقى بعد فناء خلقه، الدائم الأبدي",
        quran: "ويبقى وجه ربك ذو الجلال والإكرام",
        reference: "سورة الرحمن: 27"
      },
      {
        arabic: "الوارث",
        transliteration: "Al-Warith",
        meaning: "الذي يرث الأرض ومن عليها",
        description: "الباقي بعد فناء الخلق، الذي يرث الأرض ومن عليها",
        quran: "وإنا لنحن نحيي ونميت ونحن الوارثون",
        reference: "سورة الحجر: 23"
      },
      {
        arabic: "الرشيد",
        transliteration: "Ar-Rasheed",
        meaning: "الذي أرشد الخلق إلى مصالحهم",
        description: "الذي يرشد عباده ويدلهم على ما فيه خيرهم ومصلحتهم",
        quran: "وأنا لا ندري أشر أريد بمن في الأرض أم أراد بهم ربهم رشداً",
        reference: "سورة الجن: 10"
      },
      {
        arabic: "الصبور",
        transliteration: "As-Saboor",
        meaning: "الذي لا يعجل بالعقوبة",
        description: "الذي يصبر على عصيان العاصين ولا يعجل بعقوبتهم",
        quran: "والله صبور حليم",
        reference: "حديث شريف"
      }
    ];
    
    this.currentDailyName = null;
    this.usedNames = [];
    this.lastResetDate = null;
    
    this.loadDailyNameState();
  }

  // Load daily name state from localStorage
  loadDailyNameState() {
    try {
      const saved = localStorage.getItem('fazazi-daily-name-state');
      if (saved) {
        const state = JSON.parse(saved);
        this.usedNames = state.usedNames || [];
        this.lastResetDate = state.lastResetDate;
        this.currentDailyName = state.currentDailyName;
      }
    } catch (error) {
      console.error('Error loading daily name state:', error);
    }
  }

  // Save daily name state to localStorage
  saveDailyNameState() {
    try {
      const state = {
        usedNames: this.usedNames,
        lastResetDate: this.lastResetDate,
        currentDailyName: this.currentDailyName
      };
      localStorage.setItem('fazazi-daily-name-state', JSON.stringify(state));
    } catch (error) {
      console.error('Error saving daily name state:', error);
    }
  }

  // Get today's date as string
  getTodayDateString() {
    const today = new Date();
    return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  }

  // Get daily name (random, non-repeating)
  getDailyName() {
    const today = this.getTodayDateString();
    
    // Check if we need to reset (new day or all names used)
    if (this.lastResetDate !== today || this.usedNames.length >= this.names.length) {
      this.usedNames = [];
      this.lastResetDate = today;
    }

    // If we already have a name for today, return it
    if (this.currentDailyName && this.lastResetDate === today) {
      return this.currentDailyName;
    }

    // Get available names (not used yet)
    const availableNames = this.names.filter((_, index) => !this.usedNames.includes(index));
    
    // If no available names, reset and start over
    if (availableNames.length === 0) {
      this.usedNames = [];
      return this.getDailyName(); // Recursive call after reset
    }

    // Pick random name from available ones
    const randomIndex = Math.floor(Math.random() * availableNames.length);
    const selectedName = availableNames[randomIndex];
    const originalIndex = this.names.indexOf(selectedName);
    
    // Mark as used
    this.usedNames.push(originalIndex);
    this.currentDailyName = selectedName;
    
    // Save state
    this.saveDailyNameState();
    
    return selectedName;
  }

  // Get all names for grid display
  getAllNames() {
    return this.names;
  }

  // Get name by index
  getNameByIndex(index) {
    return this.names[index] || null;
  }

  // Search names by Arabic text
  searchNames(query) {
    if (!query) return this.names;
    
    const searchTerm = query.toLowerCase().trim();
    return this.names.filter(name => 
      name.arabic.includes(searchTerm) ||
      name.transliteration.toLowerCase().includes(searchTerm) ||
      name.meaning.includes(searchTerm)
    );
  }

  // Render names grid
  renderNamesGrid(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    
    // Add search box
    const searchContainer = document.createElement('div');
    searchContainer.className = 'asma-search-container';
    searchContainer.innerHTML = `
      <div class="search-box">
        <input type="text" id="asma-search" placeholder="البحث في أسماء الله الحسنى...">
        <i class="fas fa-search"></i>
      </div>
    `;
    container.appendChild(searchContainer);

    // Add names grid
    const gridContainer = document.createElement('div');
    gridContainer.className = 'names-grid';
    gridContainer.id = 'names-grid';
    
    this.renderNames(gridContainer, this.names);
    container.appendChild(gridContainer);

    // Add search functionality
    const searchInput = document.getElementById('asma-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const results = this.searchNames(e.target.value);
        this.renderNames(gridContainer, results);
      });
    }
  }

  // Render names in grid
  renderNames(container, names) {
    container.innerHTML = '';
    
    names.forEach((name, index) => {
      const nameCard = document.createElement('div');
      nameCard.className = 'name-card';
      nameCard.innerHTML = `
        <div class="name-arabic">${name.arabic}</div>
        <div class="name-transliteration">${name.transliteration}</div>
        <div class="name-meaning">${name.meaning}</div>
      `;
      
      nameCard.addEventListener('click', () => {
        this.showNameDetail(name);
      });
      
      container.appendChild(nameCard);
    });
  }

  // Show name detail modal
  showNameDetail(name) {
    const modal = document.getElementById('asma-detail-modal');
    const title = document.getElementById('asma-detail-title');
    const content = document.getElementById('asma-detail-content');
    
    if (!modal || !title || !content) return;

    title.textContent = name.arabic;
    content.innerHTML = `
      <div class="asma-detail-info">
        <div class="detail-section">
          <h4>النطق:</h4>
          <p>${name.transliteration}</p>
        </div>
        <div class="detail-section">
          <h4>المعنى:</h4>
          <p>${name.meaning}</p>
        </div>
        <div class="detail-section">
          <h4>الشرح:</h4>
          <p>${name.description}</p>
        </div>
        <div class="detail-section">
          <h4>من القرآن الكريم:</h4>
          <p class="quran-verse">"${name.quran}"</p>
          <p class="quran-reference">${name.reference}</p>
        </div>
      </div>
    `;
    
    modal.style.display = 'flex';
  }

  // Update daily name display
  updateDailyNameDisplay() {
    const dailyName = this.getDailyName();
    const arabicElement = document.getElementById('daily-name-arabic');
    const meaningElement = document.getElementById('daily-name-meaning');
    
    if (arabicElement && meaningElement && dailyName) {
      arabicElement.textContent = dailyName.arabic;
      meaningElement.textContent = dailyName.meaning;
    }
  }

  // Initialize the module
  init() {
    this.updateDailyNameDisplay();
    this.renderNamesGrid('asma-allah-grid');
    this.setupEventListeners();
  }

  // Setup event listeners
  setupEventListeners() {
    // Close modal button
    const closeBtn = document.getElementById('close-asma-detail');
    const modal = document.getElementById('asma-detail-modal');
    
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
      
      // Close on background click
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.style.display = 'none';
        }
      });
    }
  }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AsmaAllahAlHusna;
} else {
  window.AsmaAllahAlHusna = AsmaAllahAlHusna;
}

