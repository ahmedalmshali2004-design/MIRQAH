export type Opportunity = {
  id: number; title: string; organization: string; type: string; location: string;
  mode: string; deadline: string; match: number; tags: string[]; description: string;
  eligibility: string; link: string; featured?: boolean;
};

export const opportunities: Opportunity[] = [
  { id:1, title:"برنامج قادة الغد", organization:"مؤسسة التنمية الشبابية", type:"زمالة", location:"متاح عربياً", mode:"هجين", deadline:"30 يناير 2027", match:94, tags:["القيادة","إدارة المشاريع","التواصل"], description:"برنامج تطوير قيادي يستهدف الشباب الطموحين، ويجمع بين التدريب العملي والإرشاد وبناء شبكة علاقات مهنية.", eligibility:"الشباب من 18 إلى 30 عاماً، مع اهتمام واضح بالمبادرات المجتمعية.", link:"#", featured:true },
  { id:2, title:"منحة التميز الأكاديمي", organization:"المبادرة العربية للتعليم", type:"منحة دراسية", location:"دولي", mode:"حضوري", deadline:"12 فبراير 2027", match:88, tags:["المعدل الأكاديمي","اللغة الإنجليزية","البحث"], description:"فرصة دعم أكاديمي للطلاب الراغبين في استكمال دراساتهم وتطوير مسارهم العلمي.", eligibility:"طلاب الجامعات والخريجون وفق شروط التخصص والمعدل.", link:"#", featured:true },
  { id:3, title:"تدريب مطوري البرمجيات", organization:"TechBridge Academy", type:"تدريب", location:"عن بُعد", mode:"عن بُعد", deadline:"05 يناير 2027", match:82, tags:["JavaScript","Git","حل المشكلات"], description:"تدريب تطبيقي لبناء منتجات ويب والعمل ضمن فريق تطوير باستخدام أدوات حديثة.", eligibility:"معرفة أساسية بالبرمجة والالتزام بمتطلبات البرنامج.", link:"#", featured:true },
  { id:4, title:"متطوعو التحول الرقمي", organization:"شبكة أثر", type:"تطوع", location:"اليمن", mode:"مرن", deadline:"20 يناير 2027", match:79, tags:["التقنية","العمل الجماعي","التواصل"], description:"المساهمة في مبادرات رقمية تخدم المجتمع وتوفر خبرة عملية في بيئة تطوعية.", eligibility:"الرغبة في التعلم والعمل ضمن فريق.", link:"#", featured:false },
  { id:5, title:"محلل بيانات مبتدئ", organization:"حلول المستقبل", type:"وظيفة", location:"عن بُعد", mode:"عن بُعد", deadline:"18 يناير 2027", match:73, tags:["Excel","SQL","Python"], description:"فرصة مهنية للمبتدئين للمساهمة في تنظيف البيانات وتحليلها وإعداد التقارير.", eligibility:"مهارات تحليلية أساسية ومعرفة بأدوات البيانات.", link:"#", featured:false },
  { id:6, title:"معسكر تجربة المستخدم", organization:"Design Forward", type:"دورة", location:"متاح عربياً", mode:"عن بُعد", deadline:"02 فبراير 2027", match:68, tags:["UX","Figma","البحث"], description:"معسكر مكثف لفهم المستخدم وتصميم تجارب رقمية واضحة وقابلة للاستخدام.", eligibility:"اهتمام بالتصميم الرقمي والاستعداد لتنفيذ مشروع تطبيقي.", link:"#", featured:false }
];

export const skills = [
  { name:"حل المشكلات", level:82, status:"قوية" },
  { name:"Python", level:74, status:"جيدة" },
  { name:"HTML & CSS", level:70, status:"جيدة" },
  { name:"قواعد البيانات SQL", level:42, status:"تحتاج تطويراً" },
  { name:"Git وGitHub", level:35, status:"تحتاج تطويراً" },
  { name:"اللغة الإنجليزية", level:55, status:"متوسطة" }
];
