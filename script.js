const schoolData = {
  name: "Sala Smart",
  slogan: "Sala Smart – Learn Smart, Live Smart, Lead the Future!",
  address: "BP 511, Phum Tropeang Chhuk (Borey Sorla) Sangtak, Street 371, Phnom Penh",
  phone: "096354211",
  email: "sala.smart@education.edu",
  facebook: "Sala Smart",
  telegram: "@sala-smart",
  hours: "4 hours",
  founded: 2027
};

const translations = {
  km: {
    schoolName: schoolData.name,
    navHome: "ទំព័រដើម",
    navAbout: "អំពីយើង",
    navGrades: "កម្រិតសិក្សា",
    navSubjects: "មុខវិជ្ជា",
    navWhy: "ហេតុអ្វីជ្រើសរើសយើង",
    navAdmission: "ការចុះឈ្មោះ",
    navNews: "ព័ត៌មាន",
    navContact: "ទំនាក់ទំនង",
    parentLogin: "ចូលគណនីអាណាព្យាបាល",
    heroBadge: "សូមស្វាគមន៍មកកាន់ " + schoolData.name,
    heroTitle: "ការអប់រំប្រកបដោយគុណភាពសម្រាប់កុមារគ្រប់រូប",
    heroText: "យើងផ្តល់នូវបរិយាកាសសិក្សាប្រកបដោយភាពកក់ក្តៅ ដែលសិស្សចាប់ពីថ្នាក់ទី ១ ដល់ទី ៦ អាចអភិវឌ្ឍសមត្ថភាពសិក្សា សង្គម និងផ្លូវចិត្តបាន។ គ្រូបង្រៀនរបស់យើងយកចិត្តទុកដាក់ណែនាំសិស្សម្នាក់ៗលើដំណើរការសិក្សារបស់ពួកគេ។",
    heroApply: "ចុះឈ្មោះឥឡូវនេះ",
    heroContact: "ទំនាក់ទំនងយើង",
    statGrades: "ថ្នាក់ទី ១–៦",
    statFounded: schoolData.founded,
    statLocation: "កម្ពុជា",
    aboutBadge: "អំពីយើង",
    aboutTitle: "រឿងរ៉ាវរបស់យើង",
    aboutSubtitle: "ដំណើរនៃការសិក្សា ការរីកចម្រើន និងសហគមន៍តាំងពីឆ្នាំ " + schoolData.founded,
    aboutIntroTitle: "សេចក្តីផ្តើម",
    aboutIntroText: schoolData.name + " គឺជាសាលាបឋមសិក្សាឯកជនសម្រាប់សិស្សពីថ្នាក់ទី ១ ដល់ទី ៦ នៅកម្ពុជា។ បង្កើតឡើងក្នុងឆ្នាំ " + schoolData.founded + " យើងប្តេជ្ញាផ្តល់នូវការអប់រំប្រកបដោយគុណភាពក្នុងបរិយាកាសប្រកបដោយភាពកក់ក្តៅ ដែលសិស្សគ្រប់រូបមានអារម្មណ៍ថាត្រូវបានផ្តល់តម្លៃ និងមានការបំផុសគំនិតក្នុងការសិក្សា។",
    aboutIntroText2: "កម្មវិធីសិក្សារបស់យើងអនុវត្តតាមស្តង់ដាររបស់ក្រសួងអប់រំ យុវជន និងកីឡា ដោយរួមបញ្ចូលនូវវិធីសាស្ត្របង្រៀនទំនើបៗ ដែលលើកទឹកចិត្តឱ្យមានការចង់ដឹងចង់ឃើញ ការគិតបែបត្រិះរិះ និងការស្រលាញ់ការសិក្សា។",
    aboutMissionTitle: "បេសកកម្ម",
    aboutMissionText: "បង្កើតអ្នកសិក្សាដែលមានទំនុកចិត្ត មានក្តីមេត្តា និងមានសមត្ថភាព ដើម្បីត្រៀមខ្លួនសម្រាប់កម្រិតមធ្យមសិក្សា និងជីវិតនៅក្រៅថ្នាក់រៀន។",
    aboutVisionTitle: "ចក្ខុវិស័យ",
    aboutVisionText: "ក្លាយជាសាលាបឋមសិក្សាឈានមុខគេនៅកម្ពុជា ដែលត្រូវបានទទួលស្គាល់លើគុណភាពនៃការសិក្សា ការអភិវឌ្ឍសីលធម៌ និងការច្នៃប្រឌិតក្នុងការអប់រំ។",
    aboutValuesTitle: "តម្លៃសាលា",
    valueRespect: "ការគោរព", valueRespectDesc: "យើងប្រព្រឹត្តចំពោះគ្រប់គ្នដោយក្តីមេត្តា និងសេចក្តីថ្លៃថ្នូរ",
    valueIntegrity: "ភាពស្មោះត្រង់", valueIntegrityDesc: "យើងស្មោះត្រង់ និងធ្វើអ្វីដែលត្រឹមត្រូវ",
    valueExcellence: "ភាពល្អប្រសើរ", valueExcellenceDesc: "យើងតែងតែព្យាយាមអស់ពីសមត្ថភាព",
    valueCuriosity: "ការចង់ដឹងចង់ឃើញ", valueCuriosityDesc: "យើងស្រលាញ់ការចោទសួរ និងការស្វែងយល់",
    valueCollaboration: "កិច្ចសហការ", valueCollaborationDesc: "យើងធ្វើការរួមគ្នា និងជួយគ្នាទៅវិញទៅមក",
    gradesBadge: "កម្រិតសិក្សា ១–៦",
    gradesTitle: "កម្រិតសិក្សារបស់យើង",
    gradesSubtitle: "ចុចលើថ្នាក់នីមួយៗដើម្បីមើលព័ត៌មានលម្អិតនៃកម្មវិធីសិក្សា (ខ្លឹមសារខាងក្រោមជាឧទាហរណ៍)",
    grade1: "ថ្នាក់ទី ១", grade2: "ថ្នាក់ទី ២", grade3: "ថ្នាក់ទី ៣", grade4: "ថ្នាក់ទី ៤", grade5: "ថ្នាក់ទី ៥", grade6: "ថ្នាក់ទី ៦",
    gradeAge: "អាយុ", gradeSubjects: "មុខវិជ្ជាសំខាន់ៗ",
    grade1Age: "៦–៧ ឆ្នាំ", grade2Age: "៧–៨ ឆ្នាំ", grade3Age: "៨–៩ ឆ្នាំ", grade4Age: "៩–១០ ឆ្នាំ", grade5Age: "១០–១១ ឆ្នាំ", grade6Age: "១១–១២ ឆ្នាំ",
    grade1Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, សិល្បៈ, កីឡា",
    grade2Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, កុំព្យូទ័រ, សិល្បៈ, កីឡា",
    grade3Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, កុំព្យូទ័រ, សិល្បៈ, កីឡា",
    grade4Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, កុំព្យូទ័រ, សិល្បៈ, កីឡា",
    grade5Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, កុំព្យូទ័រ, សិល្បៈ, កីឡា",
    grade6Subjects: "ខ្មែរ, គណិតវិទ្យា, វិទ្យាសាស្ត្រ, សិក្សាសង្គម, អង់គ្លេស, កុំព្យូទ័រ, សិល្បៈ, កីឡា",
    gradeGoalsTitle: "គោលដៅសិក្សា (ឧទាហរណ៍)",
    grade1GoalsList: ["អាន និងសរសេរព្យញ្ជនៈ ស្រៈ និងពាក្យមូលដ្ឋាន", "រាប់លេខដល់ ១០០ បូកដកលេខក្នុង ២០", "សង្កេត និងពណ៌នាធម្មជាតិ", "រៀនអំពីខ្លួនឯង គ្រួសារ និងសហគមន៍", "កសាងវាក្យសព្ទអង់គ្លេស", "អភិវឌ្ឍជំនាញដៃ"],
    grade2GoalsList: ["អានស្ទាត់ និងសរសេរកថាខណ្ឌខ្លីៗ", "បូកដកលេខក្នុង ១០០ គុណមូលដ្ឋាន", "រុករកវត្ថុ សត្វ និងការពិសោធន៍", "យល់ដឹងពីសហគមន៍ និងផែនទី", "បង្កើតប្រយោគអង់គ្លេសសាមញ្ញៗ", "ជំនាញកុំព្យូទ័រមូលដ្ឋាន"],
    grade3GoalsList: ["អានសៀវភៅ និងសរសេររបាយការណ៍", "គុណ និងចែក លេខប្រភាគមូលដ្ឋាន", "សិក្សាអំពីប្រព័ន្ធអេកូឡូស៊ី និងលោហធាតុ", "រៀនភូមិសាស្ត្រ ប្រវត្តិសាស្ត្រកម្ពុជា", "អានអត្ថបទអង់គ្លេសខ្លីៗ និងសរសេរប្រយោគ", "បង្កើតបទបង្ហាញឌីជីថល"],
    grade4GoalsList: ["វិភាគអត្ថបទ និងសរសេរអត្ថបទរៀបរាប់", "គុណលេខច្រើនខ្ទង់ ចែក លេខទសភាគ", "ពិសោធន៍វិទ្យាសាស្ត្រ", "សិក្សាភូមិសាស្ត្រពិភពលោក", "សរសេរកថាខណ្ឌអង់គ្លេស", "មូលដ្ឋាននៃការសរសេរកូដ"],
    grade5GoalsList: ["ការអានបែបត្រិះរិះ និងការសរសេរច្នៃប្រឌិត", "ប្រភាគ ទសភាគ ភាគរយ", "វិធីសាស្ត្រវិទ្យាសាស្ត្រ", "ប្រវត្តិសាស្ត្រកម្ពុជាសម័យថ្មី", "បទបង្ហាញអង់គ្លេស និងការពិភាក្សា", "ពលរដ្ឋឌីជីថល និងការស្រាវជ្រាវ"],
    grade6GoalsList: ["ការវិភាគអក្សរសិល្ប៍កម្រិតខ្ពស់", "អនុបាត ភាគរយ ពិជគណិតមូលដ្ឋាន", "គម្រោងវិទ្យាសាស្ត្រឯករាជ្យ", "ការរៀបចំសម្រាប់កម្រិតមធ្យមសិក្សា", "ការទំនាក់ទំនងអង់គ្លេសស្ទាត់ជំនាញ", "ការរៀបចំផែនការសិក្សា"],
    subjectsBadge: "កម្មវិធីសិក្សា", subjectsTitle: "មុខវិជ្ជាបង្រៀន",
    subjKhmer: "ភាសាខ្មែរ", subjKhmerDesc: "ការអាន ការសរសេរ វេយ្យាករណ៍ អក្សរសិល្ប៍ និងការទំនាក់ទំនងតាមរយៈភាសាជាតិ។",
    subjMath: "គណិតវិទ្យា", subjMathDesc: "ការយល់ដឹងអំពីលេខ ប្រតិបត្តិការ ធរណីមាត្រ ការវាស់វែង និងការដោះស្រាយបញ្ហា។",
    subjScience: "វិទ្យាសាស្ត្រ", subjScienceDesc: "ការរុករកដោយផ្ទាល់លើវិទ្យាសាស្ត្រជីវិត រូបវិទ្យា និងវិទ្យាសាស្ត្រផែនដី តាមរយៈការពិសោធន៍។",
    subjSocial: "សិក្សាសង្គម", subjSocialDesc: "ប្រវត្តិវិទ្យា ភូមិវិទ្យា សីលធម៌ វប្បធម៌ និងការយល់ដឹងអំពីពិភពលោក។",
    subjEnglish: "អង់គ្លេស", subjEnglishDesc: "ការអាន វាក្យសព្ទ ការយល់អត្ថបទ ការសរសេរ និងការនិយាយប្រកបដោយទំនុកចិត្ត។",
    subjComputer: "កុំព្យូទ័រ", subjComputerDesc: "ការប្រើប្រាស់បច្ចេកវិទ្យា ការវាយអក្សរ ការប្រើប្រាស់អ៊ីនធឺណិតដោយសុវត្ថិភាព និងមូលដ្ឋានគ្រឹះនៃការសរសេរកូដ។",
    subjSports: "កីឡា និងកាយវិការ", subjSportsDesc: "សុខភាពរាងកាយ កីឡាក្រុម ការសម្របសម្រួល និងសកម្មភាពកីឡា។",
    subjArts: "សិល្បៈ និងតន្ត្រី", subjArtsDesc: "ការគូរគំនូរ សិល្បៈហត្ថកម្ម ការច្រៀង ចង្វាក់ និងការបញ្ចេញមតិប្រកបដោយភាពច្នៃប្រឌិត។",
    whyBadge: "ហេតុអ្វីជ្រើសរើសយើង", whyTitle: "ហេតុអ្វីសាលាយើង",
    whySafetyTitle: "បរិយាកាសមានសុវត្ថិភាព", whySafetyText: "ការគ្រប់គ្រងការចេញចូល មានកាមេរ៉ាសុវត្ថិភាព បុគ្គលិកសន្តិសុខដែលបានបណ្តុះបណ្តាល និងគោលនយោបាយការពារកុមារធានាបាននូវសន្តិភាពចិត្តសម្រាប់គ្រប់គ្រួសារ។",
    whyTeachersTitle: "គ្រូបង្រៀនមានសមត្ថភាព", whyTeachersText: "គ្រូបង្រៀនរបស់យើងមានគុណវុឌ្ឍិដែលទទួលស្គាល់ ទទួលបានការបណ្តុះបណ្តាលបន្ត និងយកចិត្តទុកដាក់យ៉ាងពិតប្រាកដចំពោះការរីកចម្រើនរបស់សិស្សគ្រប់រូប។",
    whyLearningTitle: "ការសិក្សាជាជំហានតូចៗ", whyLearningText: "យើងបំបែកខ្លឹមសារមេរៀនជាជំហានតូចៗ ពិនិត្យការយល់ដឹងញឹកញាប់ និងកែសម្រួលល្បឿនបង្រៀន ដើម្បីឱ្យសិស្សគ្រប់រូបទទួលបានការយល់ដឹងច្បាស់លាស់។",
    whyOnlineTitle: "ការតាមដានវត្តមានតាមអនឡាញ", whyOnlineText: "តាមរយៈកម្មវិធី Sala Smart អាណាព្យាបាលអាចពិនិត្យវត្តមានប្រចាំថ្ងៃ កិច្ចការផ្ទះ សេចក្តីជូនដំណឹង និងទំនាក់ទំនងជាមួយគ្រូបានគ្រប់ពេលវេលា។",
    dayBadge: "តារាងពេលវេលាគំរូ", dayTitle: "ថ្ងៃសិក្សាធម្មតា", daySubtitle: "ខាងក្រោមនេះគឺជាតារាងពេលវេលាគំរូសម្រាប់ថ្នាក់ទី ៣។ តារាងពិតប្រាកដនឹងខុសគ្នាតាមថ្នាក់។",
    dayTime: "ម៉ោង", dayMon: "ចន្ទ", dayTue: "អង្គារ", dayWed: "ពុធ", dayThu: "ព្រហស្បតិ៍", dayFri: "សុក្រ",
    time1: "07:00–07:15", act1: "គោរពទង់ជាតិ",
    time2: "07:15–08:00", act2a: "ខ្មែរ", act2b: "គណិតវិទ្យា", act2c: "ខ្មែរ", act2d: "គណិតវិទ្យា", act2e: "វិទ្យាសាស្ត្រ",
    time3: "08:00–08:45", act3a: "គណិតវិទ្យា", act3b: "ខ្មែរ", act3c: "គណិតវិទ្យា", act3d: "ខ្មែរ", act3e: "សិក្សាសង្គម",
    time4: "08:45–09:00", act4: "សម្រាក / អាហារសម្រន់",
    time5: "09:00–09:45", act5a: "អង់គ្លេស", act5b: "វិទ្យាសាស្ត្រ", act5c: "អង់គ្លេស", act5d: "កុំព្យូទ័រ", act5e: "សិល្បៈ / តន្ត្រី",
    time6: "09:45–10:30", act6a: "វិទ្យាសាស្ត្រ", act6b: "អង់គ្លេស", act6c: "សិក្សាសង្គម", act6d: "អង់គ្លេស", act6e: "កីឡា / កាយវិការ",
    time7: "10:30–11:00", act7: "អាហារថ្ងៃត្រង់",
    time8: "11:00–11:45", act8a: "សិក្សាសង្គម", act8b: "កុំព្យូទ័រ", act8c: "សិល្បៈ / តន្ត្រី", act8d: "កីឡា / កាយវិការ", act8e: "បណ្ណាល័យ / អាន",
    time9: "11:45–12:00", act9: "សរុបសកម្មភាព / រៀបចំរបស់របរ",
    dayNote: "ម៉ោងសិក្សា: " + schoolData.hours + "។ នេះគឺជាតារាងពេលវេលាគំរូសម្រាប់តែការបង្ហាញប៉ុណ្ណោះ។",
    galleryBadge: "វិចិត្រសាល", galleryTitle: "ជីវិតសិក្សានៅសាលា", gallerySubtitle: "ចុចលើរូបភាពណាមួយដើម្បីមើលធំ។ សូមជំនួសដោយរូបភាពពិត។",
    gallery1: "ការសិក្សាក្នុងថ្នាក់", gallery2: "ការពិសោធន៍វិទ្យាសាស្ត្រ", gallery3: "ទិវាកីឡា", gallery4: "សិល្បៈនិងហត្ថកម្ម", gallery5: "មន្ទីរពិសោធន៍កុំព្យូទ័រ", gallery6: "សកម្មភាពសាលា",
    admissionBadge: "ការចុះឈ្មោះ", admissionTitle: "ដំណើរការចុះឈ្មោះ", admissionStepsTitle: "ជំហានចំនួន ៤ ដើម្បីចុះឈ្មោះ",
    step1Title: "ទស្សនាសាលា", step1Text: "កក់ពេលវេលាដើម្បីទស្សនាសាលា ជួបគ្រូបង្រៀន និងស្វែងយល់ពីបរិយាកាសសិក្សា។",
    step2Title: "បំពេញទម្រង់បែបបទ", step2Text: "បំពេញទម្រង់ពាក្យសុំចុះឈ្មោះដែលមានព័ត៌មានលម្អិតរបស់កុមារ និងព័ត៌មានទំនាក់ទំនងរបស់អ្នក។",
    step3Title: "ដាក់ឯកសារ", step3Text: "នាំយកឯកសារចាំបាច់ (សូមមើលបញ្ជីត្រួតពិនិត្យ) ទៅកាន់ការិយាល័យសាលាដើម្បីធ្វើការផ្ទៀងផ្ទាត់។",
    step4Title: "បញ្ជាក់ និងបង់ប្រាក់", step4Text: "បង់ថ្លៃចុះឈ្មោះដើម្បីធានាទីកន្លែងសម្រាប់កូនរបស់អ្នកសម្រាប់ឆមាសខាងមុខ។",
    admissionDocsTitle: "បញ្ជីឯកសារចាំបាច់",
    admissionDocsList: ["សំបុត្រកំណើត (ដើម + ច្បាប់ចម្លង)", "សៀវភៅគ្រួសារ (ច្បាប់ចម្លង)", "អត្តសញ្ញាណប័ណ្ណអាណាព្យាបាល (ច្បាប់ចម្លង)", "ប័ណ្ណចាក់វ៉ាក់សាំង (ច្បាប់ចម្លង)", "របាយការណ៍សិក្សាចាស់ (ប្រសិនបើមាន)", "រូបថត 4x6 ចំនួនពីរ", "ទម្រង់បែបបទដែលបានបំពេញ", "បង្កាន់ដៃបង់ថ្លៃ"],
    admissionNote: "តម្រូវការអាចផ្លាស់ប្តូរបាន។ សូមទំនាក់ទំនងមកកាន់យើងសម្រាប់ព័ត៌មានចុងក្រោយ។",
    newsBadge: "ព័ត៌មាន", newsTitle: "ព័ត៌មានថ្មីៗ", newsSubtitle: "ព័ត៌មានគំរូខាងក្រោមនេះ។ សូមជំនួសដោយព័ត៌មានពិត។",
    news1Date: "១ កញ្ញា ២០២៥", news1Title: "បើកបវេសនកាលថ្មី", news1Text: "សូមស្វាគមន៍សិស្សានុសិស្ស និងគ្រួសារទាំងអស់! ឆ្នាំសិក្សា ២០២៥-២០២៦ ចាប់ផ្តើមនៅសប្តាហ៍នេះជាមួយនឹងសកម្មភាពតម្រង់ទិស។", newsTagEvent: "ព្រឹត្តិការណ៍",
    news2Date: "១៥ កញ្ញា ២០២៥", news2Title: "កិច្ចប្រជុំអាណាព្យាបាល-គ្រូបង្រៀន", news2Text: "កក់ពេលវេលា ១៥ នាទីជាមួយគ្រូរបស់កូនអ្នក ដើម្បីពិភាក្សាអំពីគោលដៅសិក្សាសម្រាប់ឆមាសនេះ។", newsTagMeeting: "កិច្ចប្រជុំ",
    news3Date: "៥ តុលា ២០២៥", news3Title: "សេចក្តីជូនដំណឹងទិវាកីឡា", news3Text: "ទិវាកីឡាប្រចាំឆ្នាំរបស់យើងនឹងប្រព្រឹត្តទៅនៅថ្ងៃទី ២៥ តុលា។ អាណាព្យាបាលត្រូវបានអញ្ជើញមកចូលរួមលើកទឹកចិត្តសិស្ស!",
    faqBadge: "សំណួរ", faqTitle: "សំណួរដែលសួរញឹកញាប់",
    faq1Q: "តើសាលាដំណើរការម៉ោងប៉ុន្មាន?", faq1A: "ម៉ោងសិក្សាគឺ " + schoolData.hours + "។ ទ្វារសាលាបើក ១៥ នាទីមុនម៉ោងចាប់ផ្តើម។",
    faq2Q: "តើសមាមាត្រសិស្សនិងគ្រូមានប៉ុន្មាន?", faq2A: "យើងរក្សាចំនួនសិស្សក្នុងមួយថ្នាក់តូច ដើម្បីធានាការយកចិត្តទុកដាក់ផ្ទាល់ខ្លួន។",
    faq3Q: "តើសាលាមានសេវាឡានក្រុងទេ?", faq3A: "បាទ យើងមានឡានក្រុងសម្រាប់សិស្សគ្របដណ្តប់លើ [តំបន់]។",
    faq4Q: "តើបង្រៀនភាសាអ្វីខ្លះ?", faq4A: "ភាសាខ្មែរគឺជាភាសាគោល។ ភាសាអង់គ្លេសត្រូវបានបង្រៀនជារៀងរាល់ថ្ងៃចាប់ពីថ្នាក់ទី ១។",
    faq5Q: "តើធ្វើដូចម្តេចដើម្បីចុះឈ្មោះចូលរៀន?", faq5A: "សូមចូលទៅកាន់ផ្នែកចុះឈ្មោះខាងលើសម្រាប់ដំណើរការ ៤ ជំហាន។",
    faq6Q: "តើសាលាមានឯកសណ្ឋានទេ?", faq6A: "បាទ សិស្សត្រូវស្លៀកឯកសណ្ឋានសាលា។",
    faq7Q: "តើអាណាព្យាបាលអាចទទួលបានព័ត៌មានដោយរបៀបណា?", faq7A: "តាមរយៈកម្មវិធី Sala Smart, កិច្ចប្រជុំអាណាព្យាបាល-គ្រូជាប្រចាំ និង Facebook/Telegram។",
    faq8Q: "តើសកម្មភាពក្រៅម៉ោងសិក្សាមានអ្វីខ្លះ?", faq8A: "យើងមានក្លិបដូចជា [ឧទាហរណ៍: បាល់ទាត់, រាំ, កុំព្យូទ័រ, សិល្បៈ, តន្ត្រី]។",
    contactBadge: "ទំនាក់ទំនង", contactTitle: "ទំនាក់ទំនងមកយើង", contactInfoTitle: "ព័ត៌មានទំនាក់ទំនង",
    contactAddress: "អាសយដ្ឋាន", contactAddressVal: schoolData.address,
    contactPhone: "ទូរស័ព្ទ", contactPhoneVal: schoolData.phone,
    contactEmail: "អ៊ីមែល", contactEmailVal: schoolData.email,
    contactFacebook: "Facebook", contactFacebookVal: schoolData.facebook,
    contactTelegram: "Telegram", contactTelegramVal: schoolData.telegram,
    contactHoursTitle: "ម៉ោងធ្វើការសាលា", contactHoursVal: schoolData.hours,
    contactFormTitle: "ផ្ញើសារមកយើង",
    formParentName: "ឈ្មោះរបស់អ្នក", formParentPhone: "លេខទូរស័ព្ទ", formChildGrade: "ថ្នាក់របស់កុមារ", formMessage: "សារ",
    formGradeSelect: "ជ្រើសរើសថ្នាក់",
    formGrade1: "ថ្នាក់ទី ១", formGrade2: "ថ្នាក់ទី ២", formGrade3: "ថ្នាក់ទី ៣", formGrade4: "ថ្នាក់ទី ៤", formGrade5: "ថ្នាក់ទី ៥", formGrade6: "ថ្នាក់ទី ៦",
    formSubmit: "ផ្ញើសារ",
    formNote: "ទម្រង់បែបបទនេះនឹងបើកកម្មវិធីអ៊ីមែលរបស់អ្នក។",
    footerSlogan: schoolData.slogan,
    mapText: "ចុចដើម្បីមើលទីតាំងសាលានៅលើ Google Maps"
  },
  en: {
    schoolName: schoolData.name,
    navHome: "Home",
    navAbout: "About",
    navGrades: "Grades",
    navSubjects: "Subjects",
    navWhy: "Why Us",
    navAdmission: "Admission",
    navNews: "News",
    navContact: "Contact",
    parentLogin: "Parent Login",
    heroBadge: "Welcome to " + schoolData.name,
    heroTitle: "Quality Education for Every Child",
    heroText: "We provide a nurturing environment where children from Grade 1 to 6 grow academically, socially, and emotionally.",
    heroApply: "Apply Now",
    heroContact: "Contact Us",
    statGrades: "Grades 1–6",
    statFounded: schoolData.founded,
    statLocation: "Cambodia",
    aboutBadge: "About Us",
    aboutTitle: "Our Story",
    aboutSubtitle: "A journey of learning, growth, and community since " + schoolData.founded,
    aboutIntroTitle: "Introduction",
    aboutIntroText: schoolData.name + " is a private primary school serving Grades 1–6 in Cambodia. Founded in " + schoolData.founded + ", we are committed to providing quality education in a warm, supportive environment where every child feels valued and inspired to learn.",
    aboutIntroText2: "Our curriculum follows the Cambodian Ministry of Education standards while incorporating modern teaching methods that encourage curiosity, critical thinking, and a love for learning.",
    aboutMissionTitle: "Mission",
    aboutMissionText: "To nurture confident, compassionate, and capable learners who are prepared for secondary education and life beyond the classroom.",
    aboutVisionTitle: "Vision",
    aboutVisionText: "To be a leading primary school in Cambodia recognized for academic excellence, character development, and innovation in education.",
    aboutValuesTitle: "Our Values",
    valueRespect: "Respect", valueRespectDesc: "We treat everyone with kindness and dignity",
    valueIntegrity: "Integrity", valueIntegrityDesc: "We are honest and do the right thing",
    valueExcellence: "Excellence", valueExcellenceDesc: "We always try our best",
    valueCuriosity: "Curiosity", valueCuriosityDesc: "We love to ask questions and explore",
    valueCollaboration: "Collaboration", valueCollaborationDesc: "We work together and help each other",
    gradesBadge: "Grades 1–6",
    gradesTitle: "Our Grade Levels",
    gradesSubtitle: "Click each grade to see sample curriculum details (content shown is an example)",
    grade1: "Grade 1", grade2: "Grade 2", grade3: "Grade 3", grade4: "Grade 4", grade5: "Grade 5", grade6: "Grade 6",
    gradeAge: "Age", gradeSubjects: "Main Subjects",
    grade1Age: "6–7 years", grade2Age: "7–8 years", grade3Age: "8–9 years", grade4Age: "9–10 years", grade5Age: "10–11 years", grade6Age: "11–12 years",
    grade1Subjects: "Khmer, Mathematics, Science, Social Studies, English, Arts, Sports",
    grade2Subjects: "Khmer, Mathematics, Science, Social Studies, English, Computer, Arts, Sports",
    grade3Subjects: "Khmer, Mathematics, Science, Social Studies, English, Computer, Arts, Sports",
    grade4Subjects: "Khmer, Mathematics, Science, Social Studies, English, Computer, Arts, Sports",
    grade5Subjects: "Khmer, Mathematics, Science, Social Studies, English, Computer, Arts, Sports",
    grade6Subjects: "Khmer, Mathematics, Science, Social Studies, English, Computer, Arts, Sports",
    gradeGoalsTitle: "Learning Goals (Example)",
    grade1GoalsList: ["Read and write Khmer consonants, vowels, and basic words", "Count to 100, add and subtract within 20", "Observe and describe the natural world", "Learn about self, family, and school community", "Build English vocabulary", "Develop fine motor skills"],
    grade2GoalsList: ["Read fluently and write short paragraphs in Khmer", "Add and subtract within 100, introduce multiplication", "Explore materials, living things, and simple experiments", "Understand local community, maps, and traditions", "Form simple English sentences and questions", "Basic computer skills"],
    grade3GoalsList: ["Read chapter books, write stories and reports in Khmer", "Multiply and divide, understand fractions basics", "Study ecosystems, forces, and the solar system", "Learn Cambodia's geography, history, and culture", "Read short English texts, write sentences with correct grammar", "Create digital presentations and use educational apps"],
    grade4GoalsList: ["Analyze texts, write structured essays in Khmer", "Multi-digit multiplication, division, decimals, geometry", "Investigate energy, matter, and human body systems", "Study world geography and ancient civilizations", "Write paragraphs in English, practice conversation", "Introduction to coding concepts with block-based programming"],
    grade5GoalsList: ["Critical reading, persuasive and creative writing in Khmer", "Fractions, decimals, percentages, pre-algebra concepts", "Scientific method: hypotheses, experiments, data analysis", "Modern Cambodian history and global citizenship", "English presentations, debates, and essay writing", "Digital citizenship, research skills, multimedia projects"],
    grade6GoalsList: ["Advanced literature analysis, academic writing in Khmer", "Ratios, proportions, algebraic thinking, statistics", "Independent science projects and research", "Civics, economics, and preparation for secondary school", "Fluent English communication and academic writing", "Portfolio development and transition preparation"],
    subjectsBadge: "Curriculum", subjectsTitle: "Subjects We Teach",
    subjKhmer: "Khmer Language", subjKhmerDesc: "Reading, writing, grammar, literature, and oral communication in Cambodia's national language.",
    subjMath: "Mathematics", subjMathDesc: "Number sense, operations, geometry, measurement, data handling, and problem-solving skills.",
    subjScience: "Science", subjScienceDesc: "Hands-on exploration of life, physical, and earth sciences through experiments and observation.",
    subjSocial: "Social Studies", subjSocialDesc: "Cambodian history, geography, civics, culture, and understanding our world.",
    subjEnglish: "English", subjEnglishDesc: "Phonics, vocabulary, reading comprehension, writing, and confident spoken communication.",
    subjComputer: "Computer", subjComputerDesc: "Digital literacy, typing, safe internet use, coding basics, and creative software tools.",
    subjSports: "Sports & PE", subjSportsDesc: "Physical fitness, team sports, coordination, health education, and active play.",
    subjArts: "Arts & Music", subjArtsDesc: "Drawing, painting, crafts, singing, rhythm, and creative self-expression.",
    whyBadge: "Why Choose Us", whyTitle: "Why Our School",
    whySafetyTitle: "Safe & Secure Campus", whySafetyText: "Controlled access, CCTV monitoring, trained security staff, and child-protection policies ensure peace of mind for every family.",
    whyTeachersTitle: "Caring, Qualified Teachers", whyTeachersText: "Our teachers hold recognized qualifications, receive ongoing training, and genuinely care about each child's growth and wellbeing.",
    whyLearningTitle: "Small-Step Learning", whyLearningText: "We break concepts into manageable steps, check understanding frequently, and adapt pace so no child falls behind or feels rushed.",
    whyOnlineTitle: "Online Attendance for Parents", whyOnlineText: "Through the Sala Smart app, parents can check daily attendance, homework, announcements, and communicate with teachers anytime.",
    admissionBadge: "Admission", admissionTitle: "Admission Process", admissionStepsTitle: "Four Steps to Enroll",
    step1Title: "Visit Our School", step1Text: "Schedule a tour to see our classrooms, meet teachers, and experience the learning environment.",
    step2Title: "Fill in the Form", step2Text: "Complete the application form with your child's details and your contact information.",
    step3Title: "Submit Documents", step3Text: "Bring the required documents (see checklist) to the school office for verification.",
    step4Title: "Confirm & Pay", step4Text: "Pay the enrollment fee to secure your child's place for the upcoming term.",
    admissionDocsTitle: "Document Checklist",
    admissionDocsList: ["Child's birth certificate (original + copy)", "Family book / residence book (copy)", "Parent/guardian ID card (copy)", "Vaccination record (copy)", "Previous school report/transfer letter (if applicable)", "Two passport-size photos of child", "Completed application form", "Enrollment fee payment receipt"],
    admissionNote: "Requirements may vary. Contact us for the latest information.",
    newsBadge: "News & Events", newsTitle: "Latest Updates", newsSubtitle: "Sample items shown below. Replace with real news and events.",
    news1Date: "1 September 2025", news1Title: "New School Year Begins", news1Text: "Welcome back students and families! The 2025–2026 academic year starts this week with orientation activities.", newsTagEvent: "Event",
    news2Date: "15 September 2025", news2Title: "Parent-Teacher Meetings", news2Text: "Schedule your 15-minute meeting with your child's teacher to discuss learning goals for the term.", newsTagMeeting: "Meeting",
    news3Date: "5 October 2025", news3Title: "Sports Day Announcement", news3Text: "Our annual Sports Day will be held on 25 October. Families are invited to cheer on the students!",
    faqBadge: "FAQ", faqTitle: "Frequently Asked Questions",
    faq1Q: "What are the school hours?", faq1A: "School hours are " + schoolData.hours + ". Gates open 15 minutes before start time.",
    faq2Q: "What is the student-teacher ratio?", faq2A: "We maintain small class sizes to ensure personalized attention.",
    faq3Q: "Is there a school bus service?", faq3A: "Yes, we offer bus routes covering [areas].",
    faq4Q: "What languages are taught?", faq4A: "Khmer is the primary language of instruction. English is taught daily from Grade 1.",
    faq5Q: "How do I apply for admission?", faq5A: "Visit the Admission section above for the four-step process.",
    faq6Q: "Is there a uniform?", faq6A: "Yes, students wear a school uniform.",
    faq7Q: "How can parents stay informed?", faq7A: "Through the Sala Smart app, regular parent-teacher meetings, and our Facebook/Telegram channels.",
    faq8Q: "What extracurricular activities are offered?", faq8A: "We offer clubs such as [examples: football, dance, robotics, art, music].",
    contactBadge: "Contact Us", contactTitle: "Get in Touch", contactInfoTitle: "Contact Details",
    contactAddress: "Address", contactAddressVal: schoolData.address,
    contactPhone: "Phone", contactPhoneVal: schoolData.phone,
    contactEmail: "Email", contactEmailVal: schoolData.email,
    contactFacebook: "Facebook", contactFacebookVal: schoolData.facebook,
    contactTelegram: "Telegram", contactTelegramVal: schoolData.telegram,
    contactHoursTitle: "School Hours", contactHoursVal: schoolData.hours,
    contactFormTitle: "Send Us a Message",
    formParentName: "Your Name", formParentPhone: "Phone Number", formChildGrade: "Child's Grade", formMessage: "Message",
    formGradeSelect: "Select grade",
    formGrade1: "Grade 1", formGrade2: "Grade 2", formGrade3: "Grade 3", formGrade4: "Grade 4", formGrade5: "Grade 5", formGrade6: "Grade 6",
    formSubmit: "Send Message",
    formNote: "This form opens your email app.",
    footerSlogan: schoolData.slogan,
    mapText: "Open our location in Google Maps",
    copyright: "All rights reserved © " + new Date().getFullYear() + " " + schoolData.name
  }
};

let currentLang = 'km';

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const langCurrent = document.getElementById('langCurrent');
  if (langCurrent) langCurrent.textContent = lang === 'km' ? 'ខ្មែរ' : 'English';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  try { localStorage.setItem('lang', lang); } catch (e) { }
}

const langBtn = document.getElementById('langBtn');
if (langBtn) {
  langBtn.addEventListener('click', () => {
    setLang(currentLang === 'km' ? 'en' : 'km');
  });
}

try {
  const saved = localStorage.getItem('lang');
  if (saved) setLang(saved);
} catch (e) { }

// Scroll & Animation Observer
window.addEventListener('scroll', () => {
  const progressBar = document.getElementById('progressBar');
  const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = (window.scrollY / scrollTotal) * 100 + '%';

  const header = document.getElementById('header');
  if (header) {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  }
});

const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));

// Navigation Scroll Spy
const navLinks = document.querySelectorAll('.nav-link[data-section]');
const navSections = Array.from(navLinks)
  .map(link => document.getElementById(link.dataset.section))
  .filter(Boolean);

const updateActiveNav = () => {
  const marker = window.scrollY + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'), 10) || 80) + 160;
  let activeSection = navSections[0];

  navSections.forEach(section => {
    if (section.offsetTop <= marker) activeSection = section;
  });

  navLinks.forEach(link => {
    link.classList.toggle('is-active', link.dataset.section === activeSection.id);
  });
};

let scrollSpyFrame;
window.addEventListener('scroll', () => {
  if (scrollSpyFrame) return;
  scrollSpyFrame = requestAnimationFrame(() => {
    updateActiveNav();
    scrollSpyFrame = null;
  });
});
window.addEventListener('resize', updateActiveNav);
window.addEventListener('load', updateActiveNav);
updateActiveNav();

// Grade Tab Switching
const gradeTabs = document.querySelectorAll('.grade-tab');
const gradePanels = document.querySelectorAll('.grade-panel');
gradeTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    gradeTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    gradePanels.forEach(p => p.classList.add('hidden'));
    document.getElementById(tab.getAttribute('aria-controls')).classList.remove('hidden');
  });
});

// Mobile Menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  const setMenuOpen = isOpen => {
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  };

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  const navLinks = nav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(navLink => navLink.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', event => {
    if (
      menuBtn.getAttribute('aria-expanded') === 'true' &&
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
}

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const image = item.querySelector('.gallery-image');
    modalTitle.textContent = item.querySelector('.gallery-caption').textContent;
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;
    galleryModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
});

modalClose.addEventListener('click', () => {
  galleryModal.classList.add('hidden');
  document.body.style.overflow = 'auto';
});

// Hero Background Slideshow
const heroSlideshow = document.getElementById('hero-slideshow');
if (heroSlideshow) {
  const heroSlides = Array.from(heroSlideshow.querySelectorAll('.hero-slide'));
  const heroDots = Array.from(heroSlideshow.querySelectorAll('.hero-slider-dot'));

  if (heroSlides.length > 1) {
    let heroSlideIndex = heroSlides.findIndex((s) => s.classList.contains('is-active'));
    if (heroSlideIndex < 0) heroSlideIndex = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let transitionSlide = null;
    let outgoingSlide = null;
    let transitionFallback = null;
    let autoplayTimer = null;
    let touchStart = null;

    const updateHeroDots = () => {
      heroDots.forEach((dot, index) => {
        dot.setAttribute('aria-current', String(index === heroSlideIndex));
      });
    };

    const finishHeroTransition = () => {
      if (!transitionSlide) return;

      if (transitionFallback !== null) {
        window.clearTimeout(transitionFallback);
        transitionFallback = null;
      }

      if (outgoingSlide) {
        outgoingSlide.classList.remove('is-exiting-left', 'is-exiting-right');
      }
      transitionSlide.classList.remove('is-entering-left', 'is-entering-right');
      transitionSlide.classList.add('is-active');
      transitionSlide = null;
      outgoingSlide = null;
    };

    const showHeroSlide = (targetIndex, direction) => {
      if (transitionSlide) return;

      const nextIndex = (targetIndex + heroSlides.length) % heroSlides.length;
      if (nextIndex === heroSlideIndex) return;

      const currentSlide = heroSlides[heroSlideIndex];
      const nextSlide = heroSlides[nextIndex];
      const enteringClass = direction === 'next' ? 'is-entering-left' : 'is-entering-right';
      const exitingClass = direction === 'next' ? 'is-exiting-right' : 'is-exiting-left';

      outgoingSlide = currentSlide;
      transitionSlide = nextSlide;
      currentSlide.classList.remove('is-active');
      currentSlide.classList.add(exitingClass);
      currentSlide.setAttribute('aria-hidden', 'true');
      nextSlide.classList.add(enteringClass);
      nextSlide.setAttribute('aria-hidden', 'false');
      heroSlideIndex = nextIndex;
      updateHeroDots();

      if (prefersReducedMotion) {
        finishHeroTransition();
        return;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (transitionSlide !== nextSlide) return;
          nextSlide.classList.remove(enteringClass);
          nextSlide.classList.add('is-active');
        });
      });

      transitionFallback = window.setTimeout(finishHeroTransition, 1100);
    };

    heroSlideshow.addEventListener('transitionend', (event) => {
      if (event.target === transitionSlide && event.propertyName === 'transform') {
        finishHeroTransition();
      }
    });

    heroDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        const forwardDistance = (index - heroSlideIndex + heroSlides.length) % heroSlides.length;
        const backwardDistance = (heroSlideIndex - index + heroSlides.length) % heroSlides.length;
        showHeroSlide(index, forwardDistance <= backwardDistance ? 'next' : 'prev');
      });
    });

    heroSlideshow.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showHeroSlide(heroSlideIndex - 1, 'prev');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showHeroSlide(heroSlideIndex + 1, 'next');
      }
    });

    heroSlideshow.addEventListener('touchstart', (event) => {
      if (event.touches.length === 1) {
        touchStart = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY
        };
      }
    }, { passive: true });

    heroSlideshow.addEventListener('touchend', (event) => {
      if (!touchStart || event.changedTouches.length === 0) {
        touchStart = null;
        return;
      }

      const deltaX = event.changedTouches[0].clientX - touchStart.x;
      const deltaY = event.changedTouches[0].clientY - touchStart.y;
      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
        showHeroSlide(heroSlideIndex + (deltaX < 0 ? 1 : -1), deltaX < 0 ? 'next' : 'prev');
      }
      touchStart = null;
    }, { passive: true });

    heroSlideshow.addEventListener('touchcancel', () => {
      touchStart = null;
    }, { passive: true });

    const stopHeroAutoplay = () => {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startHeroAutoplay = () => {
      if (
        prefersReducedMotion ||
        autoplayTimer !== null ||
        document.hidden ||
        heroSlideshow.contains(document.activeElement)
      ) {
        return;
      }

      autoplayTimer = window.setInterval(() => {
        showHeroSlide(heroSlideIndex + 1, 'next');
      }, 5000);
    };

    heroSlideshow.addEventListener('focusin', stopHeroAutoplay);
    heroSlideshow.addEventListener('focusout', (event) => {
      if (!heroSlideshow.contains(event.relatedTarget)) {
        window.setTimeout(startHeroAutoplay, 0);
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopHeroAutoplay();
      else startHeroAutoplay();
    });

    startHeroAutoplay();
  }
}

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("This is a placeholder form. In a real site, this would send data to a backend server.");
  });
}