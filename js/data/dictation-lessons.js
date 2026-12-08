// Sample data — replace with API/CMS content.
const lessonsData = [
      {
        id: "weather",
        title: "The weather",
        subtitle: "Sun, rain and seasons",
        level: "A1",
        category: "Weather",
        topic: "Weather & Seasons",
        sentences: [
          {
            english: "It is sunny today.",
            ipa: "/ɪt ɪz ˈsʌni təˈdeɪ/",
            translations: { "Français": "Il fait soleil aujourd'hui." }
          },
          {
            english: "It is raining heavily outside right now.",
            ipa: "/ɪt ɪz ˈreɪnɪŋ ˈhɛvɪli ˌaʊtˈsaɪd raɪt naʊ/",
            translations: { "Français": "Il pleut fort dehors en ce moment." }
          },
          {
            english: "Autumn leaves are falling from the trees.",
            ipa: "/ˈɔːtəm liːvz ɑː ˈfɔːlɪŋ frɒm ðə triːz/",
            translations: { "Français": "Les feuilles d'automne tombent des arbres." }
          },
          {
            english: "Remember to bring your umbrella this afternoon.",
            ipa: "/rɪˈmɛmbə tuː brɪŋ jɔːr ʌmˈbrɛlə ðɪs ˌɑːftəˈnuːn/",
            translations: { "Français": "N'oubliez pas d'apporter votre parapluie cet après-midi." }
          },
          {
            english: "Spring brings warm breezes and blooming flowers.",
            ipa: "/sprɪŋ brɪŋz wɔːm ˈbriːzɪz ænd ˈbluːmɪŋ ˈflaʊəz/",
            translations: { "Français": "Le printemps apporte des brises douces et des fleurs écloses." }
          }
        ]
      },
      {
        id: "body",
        title: "My body",
        subtitle: "Head to feet",
        level: "A1",
        category: "Body",
        topic: "The Body",
        sentences: [
          {
            english: "Wash your hands before eating dinner.",
            ipa: "/wɒʃ jɔː hændz bɪˈfɔːr ˈiːtɪŋ ˈdɪnə/",
            translations: { "Français": "Lavez-vous les mains avant de dîner." }
          },
          {
            english: "She hurt her left ankle while running.",
            ipa: "/ʃiː hɜːt hɜː lɛft ˈæŋkəl waɪl ˈrʌnɪŋ/",
            translations: { "Français": "Elle s'est fait mal à la cheville gauche en courant." }
          },
          {
            english: "Close your eyes and take a deep breath.",
            ipa: "/kləʊz jɔːr aɪz ænd teɪk ə diːp brɛθ/",
            translations: { "Français": "Fermez les yeux et prenez une grande inspiration." }
          },
          {
            english: "My shoulders feel very stiff after working.",
            ipa: "/maɪ ˈʃəʊldəz fiːl ˈvɛri stɪf ˈɑːftə ˈwɜːkɪŋ/",
            translations: { "Français": "Mes épaules sont très raides après le travail." }
          },
          {
            english: "He raised his right hand to ask a question.",
            ipa: "/hiː reɪzd hɪz raɪt hænd tuː ɑːsk ə ˈkwɛsʧən/",
            translations: { "Français": "Il a levé la main droite pour poser une question." }
          }
        ]
      },
      {
        id: "shop",
        title: "At the shop",
        subtitle: "Prices and sizes",
        level: "A1",
        category: "Shopping",
        topic: "Shopping",
        sentences: [
          {
            english: "How much does this blue jacket cost?",
            ipa: "/haʊ mʌʧ dʌz ðɪs bluː ˈʤækɪt kɒst/",
            translations: { "Français": "Combien coûte cette veste bleue ?" }
          },
          {
            english: "Do you have this shirt in a medium size?",
            ipa: "/duː juː hæv ðɪs ʃɜːt ɪn ə ˈmiːdiəm saɪz/",
            translations: { "Français": "Avez-vous cette chemise en taille moyenne ?" }
          },
          {
            english: "Can I pay by credit card at the counter?",
            ipa: "/kæn aɪ peɪ baɪ ˈkrɛdɪt kɑːd æt ðə ˈkaʊntə/",
            translations: { "Français": "Puis-je payer par carte bancaire au comptoir ?" }
          },
          {
            english: "These leather shoes are on sale today.",
            ipa: "/ðiːz ˈlɛðə ʃuːz ɑːr ɒn seɪl təˈdeɪ/",
            translations: { "Français": "Ces chaussures en cuir sont en solde aujourd'hui." }
          },
          {
            english: "Please keep your receipt in case of exchange.",
            ipa: "/pliːz kiːp jɔː rɪˈsiːt ɪn keɪs ɒv ɪksˈʧeɪnʤ/",
            translations: { "Français": "Veuillez garder votre reçu en cas d'échange." }
          }
        ]
      },
      {
        id: "food",
        title: "Food I like",
        subtitle: "Meals and preferences",
        level: "A1",
        category: "Food",
        topic: "Food & Drink",
        sentences: [
          {
            english: "I usually eat fresh fruit for breakfast.",
            ipa: "/aɪ ˈjuːʒʊəli iːt frɛʃ fruːt fɔː ˈbrɛkfəst/",
            translations: { "Français": "Je mange généralement des fruits frais au petit-déjeuner." }
          },
          {
            english: "Would you like some sugar in your tea?",
            ipa: "/wʊd juː laɪk sʌm ˈʃʊɡər ɪn jɔː tiː/",
            translations: { "Français": "Voulez-vous du sucre dans votre thé ?" }
          },
          {
            english: "This homemade vegetable soup smells delicious.",
            ipa: "/ðɪs ˈhəʊmˈmeɪd ˈvɛʤtəbəl suːp smɛlz dɪˈlɪʃəs/",
            translations: { "Français": "Cette soupe de légumes maison sent délicieusement bon." }
          },
          {
            english: "We ordered grilled salmon and roasted potatoes.",
            ipa: "/wiː ˈɔːdəd ɡrɪld ˈsæmən ænd ˈrəʊstɪd pəˈteɪtəʊz/",
            translations: { "Français": "Nous avons commandé du saumon grillé et des pommes de terre rôties." }
          },
          {
            english: "She prefers dark chocolate over sweet desserts.",
            ipa: "/ʃiː priˈfɜːz dɑːk ˈʧɒkəlɪt ˈəʊvə swiːt dɪˈzɜːts/",
            translations: { "Français": "Elle préfère le chocolat noir aux desserts sucrés." }
          }
        ]
      },
      {
        id: "day",
        title: "My day",
        subtitle: "From morning to night",
        level: "A1",
        category: "Numbers",
        topic: "Daily Routine",
        sentences: [
          {
            english: "I wake up at seven o'clock every morning.",
            ipa: "/aɪ weɪk ʌp æt ˈsɛvən əˈklɒk ˈɛvri ˈmɔːnɪŋ/",
            translations: { "Français": "Je me réveille à sept heures tous les matins." }
          },
          {
            english: "She takes the morning train to the office.",
            ipa: "/ʃiː teɪks ðə ˈmɔːnɪŋ treɪn tuː ði ˈɒfɪs/",
            translations: { "Français": "Elle prend le train du matin pour aller au bureau." }
          },
          {
            english: "We have a short lunch break at noon.",
            ipa: "/wiː hæv ə ʃɔːt lʌnʧ breɪk æt nuːn/",
            translations: { "Français": "Nous avons une courte pause déjeuner à midi." }
          },
          {
            english: "He reads a book before going to sleep.",
            ipa: "/hiː riːdz ə bʊk bɪˈfɔː ˈɡəʊɪŋ tuː sliːp/",
            translations: { "Français": "Il lit un livre avant d'aller dormir." }
          },
          {
            english: "They walk their dog in the park every evening.",
            ipa: "/ðeɪ wɔːk ðeə dɒɡ ɪn ðə pɑːk ˈɛvri ˈiːvnɪŋ/",
            translations: { "Français": "Ils promènent leur chien dans le parc tous les soirs." }
          }
        ]
      }
    ];
