/* بيانات الكورسات — مبنية على حصص مستر عطا زكي شحتو الحقيقية على يوتيوب */
const STAGES = [
  { key:'p4',    name:'الرابع الابتدائي',  short:'4 ابتدائي', stage:'ابتدائي' },
  { key:'p5',    name:'الخامس الابتدائي',  short:'5 ابتدائي', stage:'ابتدائي' },
  { key:'p6',    name:'السادس الابتدائي',  short:'6 ابتدائي', stage:'ابتدائي', soon:true },
  { key:'prep1', name:'الأول الإعدادي',    short:'1 إعدادي',  stage:'إعدادي' },
  { key:'prep2', name:'الثاني الإعدادي',   short:'2 إعدادي',  stage:'إعدادي' },
  { key:'prep3', name:'الثالث الإعدادي',   short:'3 إعدادي',  stage:'إعدادي' },
  { key:'sec1',  name:'الأول الثانوي',     short:'1 ثانوي',   stage:'ثانوي' },
  { key:'sec2',  name:'الثاني الثانوي',    short:'2 ثانوي',   stage:'ثانوي', soon:true },
  { key:'sec3',  name:'الثالث الثانوي',    short:'3 ثانوي',   stage:'ثانوي', soon:true }
];

const COURSES = [
  {
    id:'africa-location', title:'قارة إفريقيا: الموقع والكشوف الجغرافية', stageKey:'prep1',
    subject:'جغرافيا', viewsK:3300, videoId:'pQs5aEc8k_Y', cover:'assets/img/africa-location.jpg',
    blurb:'موقع القارة وأثره على التجارة والاستكشاف، والكشوف الجغرافية اللي غيّرت خريطة العالم.',
    learn:['الموقع الفلكي والجغرافي لقارة إفريقيا وأثره','أسباب الكشوف الجغرافية ونتائجها','المضائق والقنوات اللي تتحكم في حركة التجارة العالمية']
  },
  {
    id:'asia-topo', title:'الموقع والتضاريس في قارتي آسيا وأوروبا', stageKey:'prep2',
    subject:'جغرافيا', viewsK:2500, videoId:'o4tuNLnIpX8', cover:'assets/img/asia-topo.jpg',
    blurb:'الموقع الفلكي للقارتين وأهم ظواهر السطح، وإزاي التضاريس بترسم شكل النشاط الاقتصادي.',
    learn:['الموقع الفلكي والجغرافي لقارتي آسيا وأوروبا','الجبال والهضاب والسهول وأهم أمثلتها','أثر التضاريس على الزراعة والصناعة والسكان']
  },
  {
    id:'continents', title:'قارات العالم: الموقع والمساحة', stageKey:'prep3',
    subject:'جغرافيا', viewsK:2300, videoId:'JiADBec3yXI', cover:'assets/img/continents.jpg',
    blurb:'أساس الجغرافيا: القارات السبع، مساحاتها، وموقعها بالنسبة لخطوط الطول ودوائر العرض.',
    learn:['أسماء القارات ومواقعها ومساحاتها','خطوط الطول ودوائر العرض وأهميتها','ترتيب القارات من حيث المساحة وعدد السكان']
  },
  {
    id:'mesopotamia', title:'حضارة بلاد العراق القديم', stageKey:'sec1',
    subject:'تاريخ', viewsK:2100, videoId:'raGqM8HaKzQ', cover:'assets/img/mesopotamia.jpg',
    blurb:'حضارة بلاد الرافدين: قيامها، حياتها السياسية والاقتصادية، وأول قانون مكتوب في التاريخ.',
    learn:['قيام حضارة بلاد الرافدين وعواملها','الحياة السياسية والاقتصادية والدينية','الإنجازات العلمية والقانونية وأثرها على الحضارات']
  },
  {
    id:'civilization-history', title:'الحضارة والتاريخ', stageKey:'sec1',
    subject:'تاريخ', viewsK:1800, videoId:'yCLB3S0A1G4', cover:'assets/img/civilization-history.jpg',
    blurb:'أول درس في الثانوي: يعني إيه حضارة، وإيه الفرق بينها وبين الثقافة، وإزاي ندرسها من مصادرها.',
    learn:['مفهوم الحضارة والفرق بينها وبين الثقافة','مصادر دراسة الحضارات','عوامل قيام الحضارة وأسباب سقوطها']
  },
  {
    id:'pharaonic', title:'ملامح من تاريخ مصر القديمة الفرعونية', stageKey:'sec1',
    subject:'تاريخ', viewsK:1800, videoId:'ZrhBnwmYYko', cover:'assets/img/pharaonic.jpg',
    blurb:'مراحل التاريخ الفرعوني من الدولة القديمة للحديثة، وأهم الملامح الحضارية في كل مرحلة.',
    learn:['تقسيم مراحل التاريخ الفرعوني','الدولة القديمة والوسطى والحديثة','أهم الملامح الحضارية في كل عصر']
  },
  {
    id:'africa-surface', title:'مظاهر سطح قارة إفريقيا', stageKey:'prep1',
    subject:'جغرافيا', viewsK:1700, videoId:'C6SqTp2jWsk', cover:'assets/img/africa-surface.jpg',
    blurb:'هضاب القارة وأحواضها وجبالها، ودور نهر النيل في تشكيل السطح وتوزيع السكان.',
    learn:['الهضاب والأحواض والجبال في القارة','نهر النيل ودوره في تشكيل السطح','الربط بين التضاريس والنشاط البشري']
  },
  {
    id:'africa-population', title:'نمو وتوزيع سكان قارة إفريقيا', stageKey:'prep1',
    subject:'جغرافيا', viewsK:1700, videoId:'0Sompef3oa0', cover:'assets/img/africa-population.jpg',
    blurb:'سكان القارة: خصائصهم، أين يعيشون، وإيه اللي يفسّر التفاوت الكبير في التوزيع.',
    learn:['خصائص سكان القارة ونموهم','العوامل الطبيعية والبشرية في توزيع السكان','مشكلات النمو السكاني في إفريقيا']
  },
  {
    id:'old-kingdom', title:'عصر الدولة القديمة: عصر بناة الأهرام', stageKey:'prep1',
    subject:'تاريخ', viewsK:1600, videoId:'RUlimxTgeb0', cover:'assets/img/old-kingdom.jpg',
    blurb:'من أقدم عصور مصر: تنظيم الدولة، وقوة المركزية، والسبب اللي خلّى الأهرامات تتبني.',
    learn:['قيام الدولة القديمة وأسرها','تنظيم الدولة والإدارة في مصر القديمة','أسباب قوة الدولة القديمة وازدهارها']
  },
  {
    id:'egypt-africa', title:'الدور الحضاري لمصر في إفريقيا في عهد محمد علي', stageKey:'prep1',
    subject:'تاريخ', viewsK:1200, videoId:'XrfZMxOwZwc', cover:'assets/img/egypt-africa.jpg',
    blurb:'دور مصر في شرق إفريقيا في عهد محمد علي، والبعثات اللي ربطت مصر بدول الجوار.',
    learn:['الدور المصري في شرق إفريقيا','البعثات والاستكشافات في عهد محمد علي','أثر مصر الحضاري على دول الجوار']
  },
  {
    id:'asia-minerals', title:'المعادن ومصادر الطاقة في آسيا وأوروبا', stageKey:'prep2',
    subject:'جغرافيا', viewsK:1100, videoId:'UxY6CSUq9Fw', cover:'assets/img/asia-minerals.jpg',
    blurb:'الثروة المعدنية في القارتين، وتوزيع مصادر الطاقة التقليدية والمتجددة، وأثرها على الاقتصاد.',
    learn:['أهم المعادن في القارتين وتوزيعها','الطاقة التقليدية والمتجددة','أثر الثروة المعدنية على الاقتصاد القومي']
  },
  {
    id:'near-east-civ', title:'نماذج للحضارات القديمة بالشرق الأدنى', stageKey:'prep2',
    subject:'تاريخ', viewsK:1100, videoId:'nNHw5qd1ydM', cover:'assets/img/near-east-civ.jpg',
    blurb:'حضارات الشرق الأدنى القديم ومقارنة بينها في الاقتصاد والدين والفكر.',
    learn:['حضارات بلاد الشام والعراق القديمة','ملامح الحياة الاقتصادية والدينية','المقارنة بين نماذج الحضارات']
  },
  {
    id:'french-campaign', title:'الحملة الفرنسية على مصر', stageKey:'prep3',
    subject:'تاريخ', viewsK:1100, videoId:'sMatbRhoU8U', cover:'assets/img/french-campaign.jpg',
    blurb:'أسباب الحملة، والمقاومة الشعبية اللي واجهتها، والنتائج اللي فتحت باب مصر الحديثة.',
    learn:['أسباب الحملة الفرنسية على مصر','المقاومة الشعبية وموقف المصريين','نتائج الحملة سياسيًا وعلميًا']
  },
  {
    id:'phoenicia', title:'حضارة فينيقيا', stageKey:'sec1',
    subject:'تاريخ', viewsK:1100, videoId:'ef2f8OPCw0k', cover:'assets/img/phoenicia.jpg',
    blurb:'مدن فينيقيا وتجارتها، والأبجدية اللي وصلت لكل حوض البحر المتوسط.',
    learn:['موقع فينيقيا ومدنها','التجارة البحرية والأبجدية الفينيقية','أثر الفينيقيين في حضارات المتوسط']
  },
  {
    id:'places-directions', title:'الأماكن والاتجاهات من حولنا', stageKey:'p4',
    subject:'جغرافيا', viewsK:861, videoId:'X7Ud4sBZtcA', cover:'assets/img/places-directions.jpg',
    blurb:'أول خطوة في فهم المكان: تحديد موقعك، وقراءة الاتجاهات، ووصف الطريق من بيتك للمدرسة.',
    learn:['الاتجاهات الأصلية والفرعية','وصف الأماكن بالنسبة لبعضها','تدريبات على أسئلة كتاب المدرسة']
  },
  {
    id:'map-life', title:'الخريطة في حياتنا', stageKey:'p4',
    subject:'جغرافيا', viewsK:551, videoId:'JixiTCr3kL8', cover:'assets/img/map-life.jpg',
    blurb:'الخريطة مش صورة في كتاب، هي أداة بنستخدمها كل يوم. إزاي نقراها ونستفيد منها.',
    learn:['مكونات الخريطة وعناصرها','استخدام الخريطة في التنقل','قراءة الرموز ومفتاح الخريطة']
  },
  {
    id:'map-evolution', title:'تطور الخريطة', stageKey:'p4',
    subject:'جغرافيا', viewsK:400, videoId:'L6dBxOcdkPQ', cover:'assets/img/map-evolution.jpg',
    blurb:'رحلة الخريطة من نقوش الطين القديمة لحد الخرائط الرقمية على الموبايل.',
    learn:['مراحل تطور رسم الخرائط','الفرق بين الخريطة القديمة والحديثة','تدريبات الدرس الثالث من المنهج الجديد']
  },
  {
    id:'orabi', title:'الثورة العرابية وبداية الاحتلال البريطاني', stageKey:'prep3',
    subject:'تاريخ', viewsK:393, videoId:'H6SZHUbcwBk', cover:'assets/img/orabi.jpg',
    blurb:'أسباب الثورة العرابية ومطالبها، والتدخل البريطاني اللي انتهى باحتلال مصر.',
    learn:['أسباب الثورة العرابية ومطالبها','التدخل البريطاني ومعركة التل الكبير','بداية الاحتلال ونتائجه']
  },
  {
    id:'climate-change', title:'التغير المناخي وتأثيره على النظم البيئية', stageKey:'prep3',
    subject:'جغرافيا', viewsK:330, videoId:'x1zRrYPGCbo', cover:'assets/img/climate-change.jpg',
    blurb:'معنى التغير المناخي وأسبابه، وأثره على الغابات والحشائش والصحاري، وجهود الحد منه.',
    learn:['معنى التغير المناخي وأسبابه','أثره على النظم البيئية المختلفة','جهود الحد من التغير المناخي']
  },
  {
    id:'asia-tourism', title:'النشاط السياحي في قارتي آسيا وأوروبا', stageKey:'prep2',
    subject:'جغرافيا', viewsK:246, videoId:'LhjSn2w4_Zo', cover:'assets/img/asia-tourism.jpg',
    blurb:'مقومات السياحة في القارتين، وأنواعها، وأثرها على الدخل القومي.',
    learn:['مقومات السياحة في القارتين','أنواع السياحة وأهم الدول','أثر السياحة على الدخل القومي']
  },
  {
    id:'ptolemaic', title:'مصر في عصري البطالمة والرومان', stageKey:'p5',
    subject:'تاريخ', viewsK:137, videoId:'xm39sb6gR_c', cover:'assets/img/ptolemaic.jpg',
    blurb:'بعد الإسكندر: حكم البطالمة لمصر، وبعدهم الرومان، وإزاي اتغيرت الحياة في العصرين.',
    learn:['قيام دولة البطالمة وملامح حكمها','مصر تحت الحكم الروماني','أهم الآثار والفكر في العصرين']
  },
  {
    id:'national-movement', title:'كفاح الحركة الوطنية وبناء الوعي الوطني', stageKey:'prep3',
    subject:'تاريخ', viewsK:86, videoId:'IMs7O57yp9E', cover:'assets/img/national-movement.jpg',
    blurb:'مصطفى كامل ومحمد فريد: إزاي اتبنى وعي وطني وحركة كفاح ضد الاحتلال.',
    learn:['مصطفى كامل ودوره في الحركة الوطنية','محمد فريد واستكمال الكفاح','كيف تُبنى الحركة الوطنية والوعي العام']
  }
];

const stageName = k => (STAGES.find(s => s.key === k) || {}).name || '';
const stageShort = k => (STAGES.find(s => s.key === k) || {}).short || '';

function fmtViews(k){
  if (k >= 1000) {
    const m = k / 1000;
    return (m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)) + ' مليون مشاهدة';
  }
  return k + ' ألف مشاهدة';
}
