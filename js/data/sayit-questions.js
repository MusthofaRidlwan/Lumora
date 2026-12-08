// Sample data — replace with API/CMS content.
const supportedLanguages = [
      "Tiếng Việt",
      "日本語",
      "한국어",
      "中文",
      "Français",
      "Português",
      "ไทย",
      "Italiano",
      "Deutsch",
      "Español",
      "العربية",
      "Русский",
      "فارسی",
      "Nederlands"
    ];

const questionPools = {
      All: [
        {
          prompts: {
            "Français": "Vous préférerez peut-être parler d'évolution plutôt que de révolution, selon votre tolérance au bouleversement.",
            "Español": "Quizás prefieras llamarlo evolución en lugar de revolución, dependiendo de tu tolerancia al cambio radical.",
            "Deutsch": "Vielleicht ziehen Sie es vor, es Evolution statt Revolution zu nennen, je nach Ihrer Toleranz für Umbrüche.",
            "Italiano": "Potresti preferire chiamarla evoluzione piuttosto che rivoluzione, a seconda della tua tolleranza allo sconvolgimento.",
            "Português": "Você pode preferir chamar isso de evolução em vez de revolução, dependendo da sua tolerância a mudanças bruscas.",
            "Tiếng Việt": "Bạn có thể thích gọi đó là sự tiến hóa hơn là cuộc cách mạng, tùy thuộc vào khả năng chịu đựng biến động của bạn.",
            "日本語": "激変に対する許容度に応じて、革命ではなく進化と呼ぶ方がよいかもしれません。",
            "한국어": "격변에 대한 허용도에 따라 혁명보다는 진화라고 부르는 것을 선호할 수도 있습니다.",
            "中文": "根据你对剧变的承受能力，你可能更愿意称之为演变而不是革命。",
            "ไทย": "คุณอาจเลือกที่จะเรียกว่าวิวัฒนาการมากกว่าการปฏิวัติ ขึ้นอยู่กับความอดทนต่อการเปลี่ยนแปลงครั้งใหญ่ของคุณ",
            "العربية": "قد تفضل تسميته تطوراً بدلاً من ثورة، اعتماداً على مدى تحملك للاضطرابات.",
            "Русский": "Возможно, вы предпочтёте назвать это эволюцией, а не революцией, в зависимости от вашей терпимости к потрясениям.",
            "فارسی": "بسته به میزان تحمل شما در برابر دگرگونی، ممکن است ترجیح دهید آن را تکامل بنامید تا انقلاب.",
            "Nederlands": "Misschien noemt u het liever evolutie dan revolutie, afhankelijk van uw tolerantie voor ingrijpende veranderingen."
          },
          english: "You might prefer to call it evolution rather than revolution, depending on your tolerance for upheaval.",
          hintMask: "Y_ _  m_ _ _ _  p_ _ _ _ _  t_  c_ _ _  i_<br>e_ _ _ _ _ _ _ _  r_ _ _ _ _  t_ _ _  r_ _ _ _ _ _ _ _ _ ,<br>d_ _ _ _ _ _ _ _  o_  y_ _ _  t_ _ _ _ _ _ _ _  f_ _<br>u_ _ _ _ _ _ _ .",
          source: "Nuanced Comparison"
        },
        {
          prompts: {
            "Français": "La nouvelle loi entre en vigueur le mois prochain.",
            "Español": "La nueva ley entra en vigor el próximo mes.",
            "Deutsch": "Das neue Gesetz tritt nächsten Monat in Kraft.",
            "Italiano": "La nuova legge entra in vigore il mese prossimo.",
            "Português": "A nova lei entra em vigor no próximo mês.",
            "Tiếng Việt": "Đạo luật mới sẽ có hiệu lực vào tháng tới.",
            "日本語": "新しい法律は来月施行されます。",
            "한국어": "새로운 법은 다음 달에 발효됩니다.",
            "中文": "新法律将于下个月生效。",
            "ไทย": "กฎหมายใหม่จะมีผลบังคับใช้ในเดือนหน้า",
            "العربية": "يدخل القانون الجديد حيز التنفيذ الشهر المقبل.",
            "Русский": "Новый закон вступает в силу в следующем месяце.",
            "فارسی": "قانون جدید از ماه آینده به اجرا در می‌آید.",
            "Nederlands": "De nieuwe wet treedt volgende maand in werking."
          },
          english: "The new law comes into effect next month.",
          hintMask: "T_ _  n_ _  l_ _  c_ _ _ _  i_ _ _  e_ _ _ _ _  n_ _ _  m_ _ _ _ .",
          source: "News & Current Affairs"
        },
        {
          prompts: {
            "Français": "Suivez les panneaux indiquant le raccourci.",
            "Español": "Sigue las señales que indican el atajo.",
            "Deutsch": "Folgen Sie den Schildern, die auf die Abkürzung hinweisen.",
            "Italiano": "Segui i cartelli che indicano la scorciatoia.",
            "Português": "Siga as placas que indicam o atalho.",
            "Tiếng Việt": "Hãy đi theo các biển chỉ dẫn lối tắt.",
            "日本語": "近道を示す標識に従ってください。",
            "한국어": "지름길을 가리키는 표지판을 따라가세요.",
            "中文": "请按照指示捷径的路标走。",
            "ไทย": "เดินตามป้ายที่บอกทางลัด",
            "العربية": "اتبع اللافتات التي تشير إلى الطريق المختصر.",
            "Русский": "Следуйте указателям на короткий путь.",
            "فارسی": "تابلوهایی را که میان‌بر را نشان می‌دهند دنبال کنید.",
            "Nederlands": "Volg de borden die de kortere route aangeven."
          },
          english: "Follow the signs showing the shortcut.",
          hintMask: "F_ _ _ _ _  t_ _  s_ _ _ _  s_ _ _ _ _ _  t_ _  s_ _ _ _ _ _ _ .",
          source: "Asking for Directions"
        }
      ],
      A1: [
        {
          prompts: {
            "Français": "Je voudrais un café au lait, s'il vous plaît.",
            "Español": "Me gustaría un café con leche, por favor.",
            "Deutsch": "Ich hätte gerne einen Milchkaffee, bitte.",
            "Italiano": "Vorrei un caffellatte, per favore.",
            "Português": "Eu gostaria de um café com leite, por favor.",
            "Tiếng Việt": "Tôi muốn gọi một ly cà phê sữa, làm ơn.",
            "日本語": "カフェラテを一つお願いします。",
            "한국어": "라떼 한 잔 주세요.",
            "中文": "请给我一杯拿铁咖啡。",
            "ไทย": "ฉันขอลาเต้หนึ่งแก้วครับ/ค่ะ",
            "العربية": "أود الحصول على قهوة بالحليب، من فضلك.",
            "Русский": "Я бы хотел кофе с молоком, пожалуйста.",
            "فارسی": "لطفاً یک قهوه با شیر می‌خواهم.",
            "Nederlands": "Ik wil graag een koffie verkeerd, alstublieft."
          },
          english: "I would like a latte, please.",
          hintMask: "I  w_ _ _ _  l_ _ _  a  l_ _ _ _ ,  p_ _ _ _ _ .",
          source: "Coffee Shop"
        },
        {
          prompts: {
            "Français": "Où se trouve la gare la plus proche ?",
            "Español": "¿Dónde está la estación de tren más cercana?",
            "Deutsch": "Wo ist der nächste Bahnhof?",
            "Italiano": "Dov'è la stazione ferroviaria più vicina?",
            "Português": "Onde fica a estação de trem mais próxima?",
            "Tiếng Việt": "Nhà ga gần nhất ở đâu vậy?",
            "日本語": "一番近い駅はどこですか？",
            "한국어": "가장 가까운 기차역이 어디인가요?",
            "中文": "最近的火车站在哪里？",
            "ไทย": "สถานีรถไฟที่ใกล้ที่สุดอยู่ที่ไหน",
            "العربية": "أين تقع أقرب محطة قطار؟",
            "Русский": "Где находится ближайший вокзал?",
            "فارسی": "نزدیک‌ترین ایستگاه قطار کجاست؟",
            "Nederlands": "Waar is het dichtstbijzijnde treinstation?"
          },
          english: "Where is the nearest train station?",
          hintMask: "W_ _ _ _  i_  t_ _  n_ _ _ _ _ _  t_ _ _ _  s_ _ _ _ _ _ ?",
          source: "Getting Around"
        }
      ],
      A2: [
        {
          prompts: {
            "Français": "Pourriez-vous me recommander un bon restaurant près d'ici ?",
            "Español": "¿Podrías recomendarme un buen restaurante cerca de aquí?",
            "Deutsch": "Könnten Sie mir ein gutes Restaurant in der Nähe empfehlen?",
            "Italiano": "Potresti consigliarmi un buon ristorante qui vicino?",
            "Português": "Você poderia me recomendar um bom restaurante aqui perto?",
            "Tiếng Việt": "Bạn có thể giới thiệu cho tôi một nhà hàng ngon gần đây không?",
            "日本語": "この近くで良いレストランを教えていただけますか？",
            "한국어": "이 근처에 좋은 식당을 추천해 주실 수 있나요?",
            "中文": "你能给我推荐一家附近的好餐馆吗？",
            "ไทย": "คุณช่วยแนะนำร้านอาหารดีๆ แถวนี้ให้หน่อยได้ไหม",
            "العربية": "هل يمكنك أن توصي لي بمطعم جيد بالقرب من هنا؟",
            "Русский": "Не могли бы вы порекомендовать хороший ресторан неподалёку?",
            "فارسی": "می‌توانید یک رستوران خوب در همین نزدیکی به من پیشنهاد دهید؟",
            "Nederlands": "Kunt u mij een goed restaurant hier in de buurt aanbevelen?"
          },
          english: "Could you recommend a good restaurant near here?",
          hintMask: "C_ _ _ _  y_ _  r_ _ _ _ _ _ _ _  a  g_ _ _  r_ _ _ _ _ _ _ _ _  n_ _ _  h_ _ _ ?",
          source: "Dining & Travel"
        },
        {
          prompts: {
            "Français": "J'ai réservé une table pour deux personnes à vingt heures.",
            "Español": "Reservé una mesa para dos personas a las ocho.",
            "Deutsch": "Ich habe einen Tisch für zwei Personen um acht Uhr reserviert.",
            "Italiano": "Ho prenotato un tavolo per due persone alle otto.",
            "Português": "Reservei uma mesa para duas pessoas às oito horas.",
            "Tiếng Việt": "Tôi đã đặt một bàn cho hai người lúc tám giờ tối.",
            "日本語": "8時に2名でテーブルを予約しました。",
            "한국어": "8시에 두 명 자리를 예약했습니다.",
            "中文": "我预订了晚上八点两个人的座位。",
            "ไทย": "ฉันจองโต๊ะสำหรับสองคนไว้ตอนสองทุ่ม",
            "العربية": "لقد حجزت طاولة لشخصين في الساعة الثامنة.",
            "Русский": "Я забронировал столик на двоих на восемь часов.",
            "فارسی": "من یک میز برای دو نفر برای ساعت هشت رزرو کرده‌ام.",
            "Nederlands": "Ik heb een tafel voor twee personen gereserveerd om acht uur."
          },
          english: "I booked a table for two people at eight o'clock.",
          hintMask: "I  b_ _ _ _ _  a  t_ _ _ _  f_ _  t_ _  p_ _ _ _ _  a_  e_ _ _ _  o'_ _ _ _ _ .",
          source: "Booking a Table"
        }
      ],
      B1: [
        {
          prompts: {
            "Français": "Suivez les panneaux indiquant le raccourci.",
            "Español": "Sigue las señales que indican el atajo.",
            "Deutsch": "Folgen Sie den Schildern, die auf die Abkürzung hinweisen.",
            "Italiano": "Segui i cartelli che indicano la scorciatoia.",
            "Português": "Siga as placas que indicam o atalho.",
            "Tiếng Việt": "Hãy đi theo các biển chỉ dẫn lối tắt.",
            "日本語": "近道を示す標識に従ってください。",
            "한국어": "지름길을 가리키는 표지판을 따라가세요.",
            "中文": "请按照指示捷径的路标走。",
            "ไทย": "เดินตามป้ายที่บอกทางลัด",
            "العربية": "اتبع اللافتات التي تشير إلى الطريق المختصر.",
            "Русский": "Следуйте указателям на короткий путь.",
            "فارسی": "تابلوهایی را که میان‌بر را نشان می‌دهند دنبال کنید.",
            "Nederlands": "Volg de borden die de kortere route aangeven."
          },
          english: "Follow the signs showing the shortcut.",
          hintMask: "F_ _ _ _ _  t_ _  s_ _ _ _  s_ _ _ _ _ _  t_ _  s_ _ _ _ _ _ _ .",
          source: "Asking for Directions"
        },
        {
          prompts: {
            "Français": "Mon vol a été retardé de deux heures à cause du mauvais temps.",
            "Español": "Mi vuelo se retrasó dos horas debido al mal tiempo.",
            "Deutsch": "Mein Flug hatte wegen schlechten Wetters zwei Stunden Verspätung.",
            "Italiano": "Il mio volo è stato ritardato di due ore a causa del maltempo.",
            "Português": "Meu voo atrasou duas horas por causa do mau tempo.",
            "Tiếng Việt": "Chuyến bay của tôi bị hoãn hai tiếng do thời tiết xấu.",
            "日本語": "悪天候のため、私のフライトは2時間遅れました。",
            "한국어": "악천후로 인해 제 비행기가 2시간 지연되었습니다.",
            "中文": "由于天气恶劣，我的航班延误了两个小时。",
            "ไทย": "เที่ยวบินของฉันล่าช้าไปสองชั่วโมงเนื่องจากสภาพอากาศเลวร้าย",
            "العربية": "تأخرت رحلتي لمدة ساعتين بسبب سوء الأحوال الجوية.",
            "Русский": "Мой рейс задержали на два часа из-за плохой погоды.",
            "فارسی": "پرواز من به دلیل بدی آب و هوا دو ساعت تأخیر داشت.",
            "Nederlands": "Mijn vlucht had twee uur vertraging vanwege het slechte weer."
          },
          english: "My flight was delayed by two hours because of bad weather.",
          hintMask: "M_  f_ _ _ _ _  w_ _  d_ _ _ _ _ _  b_  t_ _  h_ _ _ _  b_ _ _ _ _ _  o_  b_ _  w_ _ _ _ _ _ .",
          source: "Airport & Travel"
        }
      ],
      B2: [
        {
          prompts: {
            "Français": "La nouvelle loi entre en vigueur le mois prochain.",
            "Español": "La nueva ley entra en vigor el próximo mes.",
            "Deutsch": "Das neue Gesetz tritt nächsten Monat in Kraft.",
            "Italiano": "La nuova legge entra in vigore il mese prossimo.",
            "Português": "A nova lei entra em vigor no próximo mês.",
            "Tiếng Việt": "Đạo luật mới sẽ có hiệu lực vào tháng tới.",
            "日本語": "新しい法律は来月施行されます。",
            "한국어": "새로운 법은 다음 달에 발효됩니다.",
            "中文": "新法律将于下个月生效。",
            "ไทย": "กฎหมายใหม่จะมีผลบังคับใช้ในเดือนหน้า",
            "العربية": "يدخل القانون الجديد حيز التنفيذ الشهر المقبل.",
            "Русский": "Новый закон вступает в силу в следующем месяце.",
            "فارسی": "قانون جدید از ماه آینده به اجرا در می‌آید.",
            "Nederlands": "De nieuwe wet treedt volgende maand in werking."
          },
          english: "The new law comes into effect next month.",
          hintMask: "T_ _  n_ _  l_ _  c_ _ _ _  i_ _ _  e_ _ _ _ _  n_ _ _  m_ _ _ _ .",
          source: "News & Current Affairs"
        },
        {
          prompts: {
            "Français": "Nous devons trouver un équilibre entre la croissance rapide et la durabilité.",
            "Español": "Debemos encontrar un equilibrio entre el crecimiento rápido y la sostenibilidad.",
            "Deutsch": "Wir müssen ein Gleichgewicht zwischen schnellem Wachstum und Nachhaltigkeit finden.",
            "Italiano": "Dobbiamo trovare un equilibrio tra crescita rapida e sostenibilità.",
            "Português": "Precisamos encontrar um equilíbrio entre o crescimento rápido e a sustentabilidade.",
            "Tiếng Việt": "Chúng ta cần tìm ra sự cân bằng giữa tăng trưởng nhanh và tính bền vững.",
            "日本語": "急速な成長と持続可能性のバランスをとる必要があります。",
            "한국어": "우리는 빠른 성장과 지속 가능성 사이의 균형을 찾아야 합니다.",
            "中文": "我们需要在快速增长和可持续发展之间找到平衡。",
            "ไทย": "เราต้องหาจุดสมดุลระหว่างการเติบโตอย่างรวดเร็วและความยั่งยืน",
            "العربية": "علينا إيجاد توازن بين النمو السريع والاستدامة.",
            "Русский": "Нам необходимо найти баланс между быстрым ростом и устойчивостью.",
            "فارسی": "ما باید بین رشد سریع و پایداری تعادل برقرار کنیم.",
            "Nederlands": "We moeten een balans vinden tussen snelle groei en duurzaamheid."
          },
          english: "We need to strike a balance between rapid growth and sustainability.",
          hintMask: "W_  n_ _ _  t_  s_ _ _ _ _  a  b_ _ _ _ _ _  b_ _ _ _ _ _  r_ _ _ _  g_ _ _ _ _  a_ _  s_ _ _ _ _ _ _ _ _ _ _ _ _ .",
          source: "Business Strategy"
        }
      ],
      C1: [
        {
          prompts: {
            "Français": "Vous préférerez peut-être parler d'évolution plutôt que de révolution, selon votre tolérance au bouleversement.",
            "Español": "Quizás prefieras llamarlo evolución en lugar de revolución, dependiendo de tu tolerancia al cambio radical.",
            "Deutsch": "Vielleicht ziehen Sie es vor, es Evolution statt Revolution zu nennen, je nach Ihrer Toleranz für Umbrüche.",
            "Italiano": "Potresti preferire chiamarla evoluzione piuttosto che rivoluzione, a seconda della tua tolleranza allo sconvolgimento.",
            "Português": "Você pode preferir chamar isso de evolução em vez de revolução, dependendo da sua tolerância a mudanças bruscas.",
            "Tiếng Việt": "Bạn có thể thích gọi đó là sự tiến hóa hơn là cuộc cách mạng, tùy thuộc vào khả năng chịu đựng biến động của bạn.",
            "日本語": "激変に対する許容度に応じて、革命ではなく進化と呼ぶ方がよいかもしれません。",
            "한국어": "격변에 대한 허용도에 따라 혁명보다는 진화라고 부르는 것을 선호할 수도 있습니다.",
            "中文": "根据你对剧变的承受能力，你可能更愿意称之为演变而不是革命。",
            "ไทย": "คุณอาจเลือกที่จะเรียกว่าวิวัฒนาการมากกว่าการปฏิวัติ ขึ้นอยู่กับความอดทนต่อการเปลี่ยนแปลงครั้งใหญ่ของคุณ",
            "العربية": "قد تفضل تسميته تطوراً بدلاً من ثورة، اعتماداً على مدى تحملك للاضطرابات.",
            "Русский": "Возможно, вы предпочтёте назвать это эволюцией, а не революцией, в зависимости от вашей терпимости к потрясениям.",
            "فارسی": "بسته به میزان تحمل شما در برابر دگرگونی، ممکن است ترجیح دهید آن را تکامل بنامید تا انقلاب.",
            "Nederlands": "Misschien noemt u het liever evolutie dan revolutie, afhankelijk van uw tolerantie voor ingrijpende veranderingen."
          },
          english: "You might prefer to call it evolution rather than revolution, depending on your tolerance for upheaval.",
          hintMask: "Y_ _  m_ _ _ _  p_ _ _ _ _  t_  c_ _ _  i_<br>e_ _ _ _ _ _ _ _  r_ _ _ _ _  t_ _ _  r_ _ _ _ _ _ _ _ _ ,<br>d_ _ _ _ _ _ _ _  o_  y_ _ _  t_ _ _ _ _ _ _ _  f_ _<br>u_ _ _ _ _ _ _ .",
          source: "Nuanced Comparison"
        },
        {
          prompts: {
            "Français": "Ses remarques subtiles ont mis en lumière les contradictions inhérentes au projet.",
            "Español": "Sus sutiles observaciones pusieron de relieve las contradicciones inherentes al proyecto.",
            "Deutsch": "Seine subtilen Bemerkungen brachten die dem Projekt innewohnenden Widersprüche ans Licht.",
            "Italiano": "Le sue sottili osservazioni hanno messo in luce le contraddizioni intrinseche al progetto.",
            "Português": "Suas observações sutis trouxeram à tona as contradições inerentes ao projeto.",
            "Tiếng Việt": "Những nhận xét tinh tế của anh ấy đã làm sáng tỏ những mâu thuẫn vốn có trong dự án.",
            "日本語": "彼の鋭い指摘は、その計画に内在する矛盾を浮き彫りにした。",
            "한국어": "그의 미묘한 발언은 프로젝트에 내재된 모순을 부각시켰다.",
            "中文": "他微妙的言论揭示了该项目中固有的矛盾。",
            "ไทย": "ข้อสังเกตที่แยบยลของเขาได้ชี้ให้เห็นถึงความขัดแย้งที่มีอยู่ในโครงการ",
            "العربية": "سلطت ملاحظاته الدقيقة الضوء على التناقضات الكامنة في المشروع.",
            "Русский": "Его тонкие замечания высветили противоречия, присущие этому проекту.",
            "فارسی": "نکات ظریف او تضادهای ذاتی موجود در پروژه را آشکار کرد.",
            "Nederlands": "Zijn subtiele opmerkingen brachten de inherente tegenstrijdigheden in het project aan het licht."
          },
          english: "His subtle remarks highlighted the contradictions inherent in the project.",
          hintMask: "H_ _  s_ _ _ _ _  r_ _ _ _ _ _  h_ _ _ _ _ _ _ _ _ _  t_ _  c_ _ _ _ _ _ _ _ _ _ _ _ _  i_ _ _ _ _ _ _  i_  t_ _  p_ _ _ _ _ _ .",
          source: "Critical Analysis"
        }
      ],
      C2: [
        {
          prompts: {
            "Français": "L'ambiguïté délibérée de ce discours laisse une large marge d'interprétation aux observateurs.",
            "Español": "La ambigüedad deliberada de este discurso deja un amplio margen de interpretación a los observadores.",
            "Deutsch": "Die bewusste Mehrdeutigkeit dieser Rede lässt den Beobachtern einen großen Interpretationsspielraum.",
            "Italiano": "La deliberata ambiguità di questo discorso lascia un ampio margine di interpretazione agli osservatori.",
            "Português": "A ambiguidade deliberada desse discurso deixa uma ampla margem de interpretação aos observadores.",
            "Tiếng Việt": "Sự mơ hồ có chủ ý trong bài phát biểu này để lại khoảng trống diễn giải rộng lớn cho giới quan sát.",
            "日本語": "この演説の意図的な曖昧さは、観測者に幅広い解釈の余地を残している。",
            "한국어": "이 연설의 의도적인 모호함은 관측자들에게 폭넓은 해석의 여지를 남긴다.",
            "中文": "这篇演讲蓄意的模棱两可给观察者留下了很大的解释余地。",
            "ไทย": "ความคลุมเครือโดยเจตนาของสุนทรพจน์นี้เปิดช่องให้ผู้สังเกตการณ์ตีความได้อย่างกว้างขวาง",
            "العربية": "يترك الغموض المتعمد في هذا الخطاب مجالاً واسعاً للتأويل أمام المراقبين.",
            "Русский": "Преднамеренная двусмысленность этой речи оставляет наблюдателям широкий простор для толкования.",
            "فارسی": "ابهام عمدی این سخنرانی فضای گسترده‌ای برای تفسیر در اختیار ناظران قرار می‌دهد.",
            "Nederlands": "De opzettelijke dubbelzinnigheid van deze toespraak laat waarnemers veel ruimte voor interpretatie."
          },
          english: "The deliberate ambiguity of this speech leaves observers wide room for interpretation.",
          hintMask: "T_ _  d_ _ _ _ _ _ _ _ _  a_ _ _ _ _ _ _ _  o_  t_ _ _  s_ _ _ _ _  l_ _ _ _ _  o_ _ _ _ _ _ _ _  w_ _ _  r_ _ _  f_ _  i_ _ _ _ _ _ _ _ _ _ _ _ _ .",
          source: "Rhetoric & Diplomacy"
        },
        {
          prompts: {
            "Français": "Il a su conjuguer rigueur intellectuelle et éloquence sans jamais céder à la facilité.",
            "Español": "Supo combinar rigor intelectual y elocuencia sin caer nunca en lo superficial.",
            "Deutsch": "Er verstand es, intellektuelle Strenge und Eloquenz zu verbinden, ohne je oberflächlich zu werden.",
            "Italiano": "Ha saputo coniugare rigore intellettuale ed eloquenza senza mai scadere nella banalità.",
            "Português": "Ele soube aliar rigor intelectual e eloquência sem jamais ceder ao lugar-comum.",
            "Tiếng Việt": "Ông ấy đã khéo léo kết hợp sự chặt chẽ về trí tuệ với tài hùng biện mà không bao giờ rơi vào lối mòn sáo rỗng.",
            "日本語": "彼は安易な表現に流れることなく、知的な厳密さと雄弁さを見事に融合させた。",
            "한국어": "그는 안이한 표현에 타협하지 않으면서도 지적 엄밀함과 웅변을 훌륭히 결합해 냈다.",
            "中文": "他巧妙地将理智的严谨与雄辩结合在一起，从未流于肤浅。",
            "ไทย": "เขาสามารถผสานความเคร่งครัดทางปัญญาเข้ากับวาทศิลป์ได้อย่างลงตัวโดยไม่ยอมจำนนต่อความมักง่าย",
            "العربية": "نجح في الجمع بين الصرامة الفكرية والبلاغة دون أن ينزلق يوماً إلى السطحية.",
            "Русский": "Ему удалось соединить интеллектуальную строгость и красноречие, ни разу не скатившись в банальность.",
            "فارسی": "او توانست دقت فکری و فصاحت را بدون افتادن در دام سطحی‌نگری با هم تلفیق کند.",
            "Nederlands": "Hij wist intellectuele strengheid en welsprekendheid te verenigen zonder ooit in oppervlakkigheid te vervallen."
          },
          english: "He managed to combine intellectual rigor with eloquence without ever resorting to clichés.",
          hintMask: "H_  m_ _ _ _ _ _  t_  c_ _ _ _ _ _  i_ _ _ _ _ _ _ _ _ _ _  r_ _ _ _  w_ _ _  e_ _ _ _ _ _ _ _  w_ _ _ _ _ _  e_ _ _  r_ _ _ _ _ _ _ _  t_  c_ _ _ _ _ _ .",
          source: "Literary Critique"
        }
      ]
    };
