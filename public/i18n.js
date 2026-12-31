(()=>{const K='title,all,one,pause,resume,live,offline,running,approvals,today,log,hourly,cache,heat,ledger,model,state,working,done,idle,error,waiting,calls'.split(',');
const R={
tr:'Ajan akışı|Tüm oturumlar|Oturum|Duraklat|Sürdür|canlı|bağlantı yok|çalışıyor|onay|Bugünkü token|Olay günlüğü|Saatlik token|Önbellek isabeti|Etkinlik ısısı|Ajan defteri|model|durum|çalışıyor|bitti|boşta|hata|bekliyor|çağrı',
en:'Agent flow|All sessions|Session|Pause|Resume|live|offline|running|approvals|Tokens today|Event log|Tokens per hour|Cache hit|Activity heat|Agent ledger|model|state|working|done|idle|error|waiting|calls',
zh:'智能体流程|所有会话|会话|暂停|继续|在线|离线|运行中|待审批|今日令牌|事件日志|每小时令牌|缓存命中|活动热度|智能体清单|模型|状态|工作中|完成|空闲|错误|等待中|次调用',
hi:'एजेंट प्रवाह|सभी सत्र|सत्र|रोकें|जारी रखें|लाइव|ऑफ़लाइन|चालू|अनुमोदन|आज के टोकन|घटना लॉग|प्रति घंटा टोकन|कैश हिट|गतिविधि ताप|एजेंट सूची|मॉडल|स्थिति|काम जारी|पूर्ण|खाली|त्रुटि|प्रतीक्षा|कॉल',
es:'Flujo de agentes|Todas las sesiones|Sesión|Pausar|Reanudar|en vivo|sin conexión|activos|aprobaciones|Tokens de hoy|Registro de eventos|Tokens por hora|Aciertos de caché|Mapa de actividad|Lista de agentes|modelo|estado|trabajando|hecho|inactivo|error|esperando|llamadas',
fr:'Flux des agents|Toutes les sessions|Session|Pause|Reprendre|en direct|hors ligne|actifs|approbations|Jetons du jour|Journal des événements|Jetons par heure|Succès du cache|Carte d’activité|Registre des agents|modèle|état|au travail|terminé|inactif|erreur|en attente|appels',
ar:'تدفق الوكلاء|كل الجلسات|جلسة|إيقاف مؤقت|استئناف|مباشر|غير متصل|قيد التشغيل|موافقات|رموز اليوم|سجل الأحداث|الرموز لكل ساعة|إصابة الذاكرة المؤقتة|كثافة النشاط|سجل الوكلاء|النموذج|الحالة|يعمل|انتهى|خامل|خطأ|ينتظر|استدعاءات',
bn:'এজেন্ট প্রবাহ|সব সেশন|সেশন|বিরতি|চালু করুন|লাইভ|অফলাইন|চলছে|অনুমোদন|আজকের টোকেন|ইভেন্ট লগ|ঘণ্টাপ্রতি টোকেন|ক্যাশ হিট|কার্যকলাপের তাপ|এজেন্ট তালিকা|মডেল|অবস্থা|কাজ করছে|সম্পন্ন|অলস|ত্রুটি|অপেক্ষায়|কল',
pt:'Fluxo de agentes|Todas as sessões|Sessão|Pausar|Retomar|ao vivo|desligado|em execução|aprovações|Tokens de hoje|Registo de eventos|Tokens por hora|Acertos de cache|Calor de atividade|Lista de agentes|modelo|estado|a trabalhar|concluído|inativo|erro|à espera|chamadas',
ru:'Поток агентов|Все сессии|Сессия|Пауза|Продолжить|онлайн|нет связи|работают|запросы|Токены за сегодня|Журнал событий|Токены по часам|Попадания в кэш|Тепловая карта|Список агентов|модель|статус|работает|готово|простой|ошибка|ожидает|вызовов'};
const L={};for(const c in R){const v=R[c].split('|');L[c]=Object.fromEntries(K.map((k,i)=>[k,v[i]]))}
if(typeof module!=='undefined')module.exports=L;else window.I18N=L})();
