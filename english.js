const englishMenus={
 seongsan:{
  name:'Morning in Seongsan',type:'Buckwheat sponge · Matcha mousse',
  alt:'Morning in Seongsan on a wooden table, topped with matcha mousse and a dried Hallabong citrus slice',
  natureAlt:'Seongsan Ilchulbong beyond still water and dark volcanic stone',
  natureLabel:'The green ridge and dark stones of Seongsan Ilchulbong: the landscape behind this dessert.',
  poem:'Seeds, tender leaves and ripe fruit.\nDifferent textures of nature, brought together in a bite.',
  pause:'Before adding the cream,\n take a moment to smell the buckwheat sponge.',
  connection:'Buckwheat becomes a sponge, and matcha becomes a soft mousse. Scatter the black sesame crumble and stand a dried Hallabong slice beside the mousse: the ingredients begin to form a little landscape of Seongsan.',
  steps:[['Bake and cool the sponge','Bake a thin layer of sponge made with buckwheat flour. Let it cool completely, then cut it to fit your mould or plate.'],['Spread the Hallabong jam','Spread a thin, even layer of Hallabong citrus jam over the cooled sponge.'],['Add the cream and mousse','Layer the whipped cream, black sesame crumble and matcha mousse to bring the different textures together.'],['Finish the decoration','Add a dried Hallabong slice and the prepared decorations. When tasting, scoop all the way down to the buckwheat sponge.']],
  note:'A brief reminder of the steps from class. For the mousse and sponge quantities, please refer to your class recipe.'
 },
 gujwa:{
  name:'Afternoon in Gujwa',type:'Carrot cream cheese tart',
  alt:'Afternoon in Gujwa, a tart with carrot cookies and cream cheese frosting on a wooden table beside a stone wall',
  natureAlt:'Fresh carrots with leafy tops beside soil and volcanic stone',natureLabel:'A root growing quietly beneath the soil',
  poem:'Carrots grown beneath the soil,\n their colour and sweetness folded into a soft cream.',
  pause:'Look at the rings in a cut carrot.\nCan you still see its colour once it becomes a cream?',
  connection:'Carrot purée is folded into both the almond filling and the cream cheese frosting.\nIts colour and flavour find a place inside a crisp tart shell.',
  steps:[['Prepare the tart shell','Combine butter, icing sugar and egg with cake flour, ground almonds and salt to make a dough. Roll it out, line the tin and bake.'],['Add the carrot almond filling','Mix butter, sugar, egg and ground almonds with carrot purée and cake flour. Add a little salt and lemon zest, fill the tart shell and bake.'],['Make the carrot cream cheese frosting','Beat cream cheese and butter until smooth. Mix in icing sugar, carrot purée and lemon juice, then add a little salt and vanilla powder.'],['Cool and decorate','Once the tart has cooled completely, pipe the carrot cream cheese frosting on top and finish with the prepared decorations.']],
  note:'These steps are based on the ingredient notes. Baking time varies with the tin and oven, so follow the guidance given in class. Refrigerate the tart once the frosting has been added.'
 },
 halla:{
  name:'Forest of Halla',type:'Shiitake quiche',
  alt:'Forest of Halla, a golden quiche filled with shiitake mushrooms, vegetables and cheese',
  natureAlt:'Moss-covered volcanic stones and fern leaves in the forest',natureLabel:'Textures that linger in the shade',
  poem:'Think of the shade beneath the trees of Hallasan.\nNotice the texture and aroma of the shiitake.',
  pause:'Look at the mushroom caps and the gills beneath.\nHow does their aroma change in the oven?',
  connection:'Pour the egg and cream mixture over the shiitake and vegetables, then bake until golden.\nThe mushrooms keep their shape, while their aroma becomes part of the filling.',
  steps:[['Pre-bake the pastry','Roll out the dough, line the tin and prick the base with a fork. Line with baking paper, add baking weights and bake. Remove the weights, bake a little longer, then brush with egg yolk.'],['Prepare the filling','Prepare the onion, bacon, broccoli, shiitake mushrooms and cherry tomatoes, along with the pizza cheese.'],['Mix the savoury custard','Add a pinch each of salt and sugar and a little pepper to 3 eggs. Stir in cream, milk and Parmesan.'],['Fill and bake','Add the filling, custard and toppings to the pastry shell. The original recipe gives 180°C for 25 minutes as a guide; check the quiche and adjust for your oven.']],
  note:'A summary of the shiitake quiche recipe. For exact quantities and pastry pre-baking instructions, see the original Korean recipe below.'
 }
};

const englishNarratives = {
  "seongsan": {
    "title": "A morning that begins with a seed.",
    "intro": [
      "A little dessert takes the shape of sunrise beside Seongsan Ilchulbong. Matcha mousse forms the green peak, black sesame crumble the dark stones, and dried Hallabong citrus the orange sun. Look beneath them and there is a thin buckwheat sponge. A grain long familiar at Jeju tables holds up the whole scene.",
      "Buckwheat fields and tea gardens follow different rhythms on the same island. Buckwheat flowers and sets seed, completing a season’s crop; tea bushes stay in the ground to put out new leaves. Today we bake the grain and fold matcha, made from tea leaves, into cream. Each spoonful brings a little toasted grain, then the gentle bitterness of tea."
    ],
    "stories": [
      {
        "name": "Buckwheat",
        "sub": "A season in the field, a place at the table",
        "text": "With its short growing season, buckwheat can fit between other crops. Jeju grows varieties suited to spring and autumn and has become one of Korea’s main producing regions. Cool weather, ground that drains well and insects carrying pollen between flowers all help the seeds to set. The harvest also becomes bingtteok, a thin buckwheat pancake wrapped around cooked radish. Behind the white flowers are ordinary days of tending fields and making meals.",
        "use": "We mix buckwheat flour into the batter and bake a thin sponge. Taste a small piece before adding cream to get to know the grain. Then, in the finished dessert, scoop right down to the base: its toasted flavour lingers beneath the soft mousse."
      },
      {
        "name": "Matcha and black sesame",
        "sub": "The light and shade around a tea leaf",
        "text": "Jeju’s mild climate and volcanic soil are part of the setting for its tea gardens. Pores in the soil allow water and air to move; clouds and mist over the island’s foothills change the light reaching the leaves. Growers also tend that light. In Jeju, shade netting is used for tea destined for green tea powder. The low rows of green reflect both the growing conditions and the work of watching the leaves and choosing when to pick them.",
        "use": "Here, matcha becomes a mousse shaped into a green peak. Its gentle bitterness remains noticeable in the cream. A scattering of black sesame crumble recalls the dark volcanic stone and adds a toasted, crisp bite alongside the smooth mousse."
      },
      {
        "name": "Hallabong citrus",
        "sub": "A slice of citrus, a little fragrance",
        "text": "Hallabong is a citrus fruit closely associated with Jeju. Its orange colour becomes the Seongsan sun on this plate, but we want to keep its fragrance too. Cooked into jam or dried in thin slices, the same fruit takes on different forms. You see a small sunrise and taste citrus between the tea and grain.",
        "use": "We spread a thin layer of Hallabong jam over the sponge and stand a dried slice beside the mousse. The jam brings brightness to the cream. Before tasting the dried slice, bring it a little closer and notice its scent."
      }
    ],
    "plate": [
      [
        "The base",
        "Buckwheat sponge",
        "A soft base baked with buckwheat flour, carrying the flavour of toasted grain."
      ],
      [
        "In between",
        "Hallabong jam · Whipped cream",
        "Thin layers of jam and cream connect the sponge with the flavours above."
      ],
      [
        "The surface",
        "Black sesame crumble",
        "Crisp pieces resembling dark stones add texture to the soft layers."
      ],
      [
        "The finishing touch",
        "Matcha mousse · Hallabong",
        "A green peak and an orange sun complete the Seongsan scene."
      ]
    ],
    "taste": "Begin with the aroma of the matcha mousse, then scoop down to include the buckwheat sponge. Different combinations of layers reveal different flavours within the same dessert.",
    "detailAlt": "Small white buckwheat flowers among green leaves",
    "detailCaption": "Buckwheat · From small flowers to a fragrant sponge.",
    "source": [
      [
        "Rural Development Administration · Growing buckwheat (Korean)"
      ],
      [
        "Jeju Agricultural Research and Extension Services · Spring and autumn buckwheat (Korean)"
      ],
      [
        "Jeju Tourism Organization · Buckwheat and bingtteok (Korean)"
      ],
      [
        "Osulloc · The setting of Jeju tea gardens (Korean)"
      ],
      [
        "Jeju Agricultural Research and Extension Services · Shade cultivation for powdered tea (Korean)"
      ]
    ]
  },
  "gujwa": {
    "title": "Bringing up the colour beneath the soil.",
    "intro": [
      "Walking past a carrot field in Gujwa, you see the leaves first. The familiar orange stays underground until harvest. Sown in summer and tended into winter, these roots are where Afternoon in Gujwa begins: cutting a carrot, cooking it, making a purée and mixing it into cream.",
      "The purée goes into both the almond filling inside the tart and the cream cheese frosting above it. One is baked; the other stays cool and soft. Even as we plant little carrot cookies in black sesame soil, it is the same root that runs through the dessert."
    ],
    "stories": [
      {
        "name": "Carrot",
        "sub": "Volcanic ash soil and a winter crop",
        "text": "Gujwa’s carrots grow in volcanic ash soil, in a climate that allows outdoor cultivation through winter. Their long roots need deeply worked ground and enough moisture, without water standing around them. In Jeju, the crop is sown in summer and harvested from winter into early spring. Behind its vivid colour and tender flesh is a season of growers caring for soil and water. Hold a carrot in your hand and that hidden part of the field becomes something you can touch.",
        "use": "We cook the carrots and blend them into a fine purée, then divide it between the almond filling and cream cheese frosting. The filling bakes inside the shell; the frosting goes on once the tart is completely cool. The root’s shape is gone, but its pale orange colour and flavour remain in both layers."
      },
      {
        "name": "Almond and cream cheese",
        "sub": "Toasted almond and a little tang",
        "text": "Once carrot is folded into a filling, it can take a moment to recognise its flavour. Toasted almond may come first, followed by the tang of cream cheese. Taste the two fillings separately, then together, and notice how the carrot changes with each companion. This is a tart for finding small differences as you eat.",
        "use": "Ground almonds go into the pastry and the filling. On top, we pipe the carrot cream cheese frosting in a swirl. A little lemon zest in the almond filling and lemon juice in the frosting add fragrance and acidity."
      },
      {
        "name": "Black sesame and little cookies",
        "sub": "The last few touches to a little field",
        "text": "Scatter black sesame crumble over one side and a patch of earth appears beside the orange cream. Planting the carrot cookies and placing a dol hareubang, Jeju’s stone grandfather figure, is a way to remember Gujwa. The spacing can vary; a cookie may lean a little. Each person makes a different field, with a connection to the carrot they started with.",
        "use": "Place the carrot cookies, dol hareubang cookie and pecans over the sesame crumble. Look at the finished scene, then take some frosting and decoration together. The soft carrot cream gives way to crisp biscuit and nuts."
      }
    ],
    "plate": [
      [
        "The base",
        "Tart shell",
        "Dough is fitted to the tin and baked into a crisp shell for the filling."
      ],
      [
        "Inside",
        "Carrot almond filling",
        "Carrot purée is mixed into the almond filling and baked inside the shell."
      ],
      [
        "On top",
        "Carrot cream cheese frosting",
        "Piped in a swirl once the tart has cooled completely."
      ],
      [
        "The little field",
        "Black sesame · Cookies · Pecans",
        "The finishing touches add the shapes of soil and carrots, and a crisp bite."
      ]
    ],
    "taste": "Try a little frosting first, then cut a bite that includes the shell and almond filling. Notice how the same carrot tastes different in the soft frosting and the baked filling.",
    "source": [
      [
        "Gujwa Agricultural Cooperative · Carrots, soil and cultivation (Korean)"
      ],
      [
        "Jeju Agricultural Research and Extension Services · Carrot growth and water management (Korean)"
      ]
    ]
  },
  "halla": {
    "title": "From wood to a warm slice.",
    "intro": [
      "Thinking of Hallasan’s forest, we picture the wood and shade beneath the green leaves. Jeju’s tradition of growing shiitake on logs connects that setting with food. The fungus spreads through the wood before the mushrooms appear, and the grower waits. Forest of Halla is a savoury quiche that begins with this relationship.",
      "Before cutting a shiitake, turn its cap over. Look at the close-set gills, feel its springiness and notice its scent. Then arrange it with vegetables inside the pastry, pour in the custard and bake. The warm aroma when the oven opens is part of the forest we want you to encounter here."
    ],
    "stories": [
      {
        "name": "Shiitake mushrooms",
        "sub": "The growth you cannot see inside the wood",
        "text": "A shiitake begins with fungal threads, called mycelium, inside wood. In log cultivation, growers introduce the fungus into oak and other suitable timber, then wait for it to spread. They provide shade and airflow and watch the moisture so the wood does not dry out. This way of growing, practised in Jeju too, calls for attention to the conditions around the logs. Before a mushroom can be seen, much of its growing has already happened inside.",
        "use": "Cut the shiitake into pieces that keep their shape and bite. Spread them among the onion, bacon and vegetables, then pour over the custard. You can still find them in the cut face of the baked quiche. Take your time with a piece of mushroom inside the soft filling."
      },
      {
        "name": "Vegetables and bacon",
        "sub": "Forest colours, flavours to eat together",
        "text": "Green broccoli sits beside brown shiitake, with red cherry tomatoes in between. The arrangement recalls a forest, but as you eat, each ingredient has its own part: the bite of mushroom, a little juicy tomato, the saltiness of bacon. Shiitake stays at the centre while the flavours change from mouthful to mouthful.",
        "use": "Distribute the onion, broccoli, cherry tomatoes and bacon through the pastry shell rather than piling them in one place. Each slice should contain both mushrooms and vegetables."
      },
      {
        "name": "Savoury custard and pastry",
        "sub": "Becoming a slice in the oven",
        "text": "The custard fills the spaces between mushrooms and vegetables. In the oven it sets softly, while the pastry edges turn golden. Ingredients prepared separately become something you can cut and share. Taste the crisp edge with the moist centre to notice the springiness of the shiitake.",
        "use": "Pre-bake the shell, add the filling and pour in a mixture of eggs, cream, milk and Parmesan. Add cheese and return it to the oven. The mushrooms and vegetables sit in soft custard, surrounded by crisp pastry."
      }
    ],
    "plate": [
      [
        "The base",
        "Pre-baked pastry",
        "Bake the pastry shell before adding the filling."
      ],
      [
        "Inside",
        "Shiitake · Vegetables · Bacon",
        "Keep the mushrooms’ shape and the ingredients’ individual colours."
      ],
      [
        "Bringing it together",
        "Eggs · Cream · Milk",
        "Pour between the ingredients so the filling sets softly as it bakes."
      ],
      [
        "To finish",
        "Cheese and the heat of the oven",
        "A golden surface and a rich, savoury aroma."
      ]
    ],
    "taste": "Cut a slice and look for the shiitake inside. Try the crisp edge together with the soft custard centre to notice the mushrooms’ texture more clearly.",
    "source": [
      [
        "Jeju Agricultural Research and Extension Services · Log-grown shiitake (Korean)"
      ],
      [
        "KNN · Shiitake cultivation around Hallasan, past and present (Korean)"
      ]
    ]
  }
};
const sharedEnglish={
 '자연에서,<br>한 접시로.':'From nature,<br>to the table.',
 '숲에서 만나던 제주를<br>오늘은 눈앞의 재료에서 느껴봅니다.':'Discover a little of Jeju’s nature<br>in the ingredients before you.',
 '이끼와 고사리, 현무암이 어우러진 숲':'Moss, ferns and volcanic stone in the forest',
 '빛과 그늘, 잎과 흙에 잠시 머무르기.':'A moment among light, shade, leaves and earth.',
 '오늘 만드는 메뉴':'Today’s baking',
 '제주에서 시작한 재료 이야기':'Ingredient stories from Jeju',
 '풍경에서 만난 재료가, 오늘의 메뉴에 들어오기까지.':'From the landscape to the dish you make today.',
 '이 메뉴에는 이렇게 들어갑니다':'How we use it in this dish',
 '현무암 돌담 곁으로 낮고 푸르게 이어지는 녹차밭':'Low green tea hedges beside a volcanic stone wall',
 '녹차 · 푸른 찻잎에서 부드러운 말차 무스로.':'Green tea · From tender leaves to soft matcha mousse.',
 '표고의 갓과 안쪽 주름':'Shiitake caps and the gills beneath',
 '버섯의 결을 가까이.':'A closer look at the texture of mushrooms.',
 '한 접시 안에서 만나는 순서':'How the dish comes together',
 '위아래로 무엇을 담았는지, 완성된 메뉴와 함께 살펴보세요.':'Look at the finished dish and follow what goes into each layer.',
 '잠시, 재료에 머무르기':'Take a moment with the ingredients',
 '자연의 결을 담는 손.':'Making with the textures of nature.',
 '오븐에 넣기 전 채소와 표고로 속을 채운 실제 파이':'The quiche filled with shiitake and vegetables, ready for the oven',
 '탐라테이블에서 함께 반죽을 만드는 실제 수업 모습':'Making dough together in a Tamna Table class',
 '굽기 전, 재료 그대로의 색.':'The colours of the ingredients before baking.',
 '탐라테이블에서 함께 만드는 시간.':'Time spent making together at Tamna Table.',
 '이제, 천천히 한 입.':'Now, take a slow first bite.',
 '집에서 다시 만들기':'Make it again at home',
 '수업에서 함께한 순서를 간단히 돌아봅니다.':'A short reminder of the steps we followed in class.',
 '원본 레시피 PDF ↓':'Original recipe PDF (Korean) ↓',
 '한라의-숲-레시피.pdf':'Halla-forest-recipe-KO.pdf',
 '재료 이야기 참고 자료':'Further reading on the ingredients',
 '제주와 재료에 관한 일반적인 배경 자료입니다. 실제 사용 원료의 납품처나 재배지를 뜻하지 않습니다.':'General background on Jeju and its ingredients. These sources do not identify the suppliers or growing locations of the ingredients used in class.',
 '나무 가구와 작업대가 있는 탐라테이블 실제 센터':'The Tamna Table studio, with wooden furniture and worktops',
 '탐라테이블의 공간':'The Tamna Table studio',
 '한 접시에 담은 제주가<br>오늘의 기억으로 남기를.':'May this little taste of Jeju<br>be something you remember.',
 '본문으로 이동':'Skip to content',
 '탐라테이블 홈':'Tamna Table home',
 'Tamna Table — 산과 바다, 잎을 담은 탐라테이블 공식 로고':'Tamna Table logo, with a mountain, sea and leaves',
 '제주 자연과 함께하는 베이킹':'Baking inspired by Jeju’s nature',
 '탐라테이블 · 제주의 결을 굽다':'Tamna Table · A taste of Jeju, made by you',
 '브레인코칭감성융합연구소 BE STUDIO':'BE STUDIO',
 '메뉴와 재료 이야기를 보려면 JavaScript를 켜주세요.':'Please enable JavaScript to explore the menus and ingredient stories.',
 '숲에서 만나던 제주를 오늘은 눈앞의 재료에서 느껴봅니다. 탐라테이블의 자연과 재료, 베이킹 이야기.':'Discover Jeju through the ingredients before you. Stories of nature, ingredients and baking at Tamna Table.',
 '탐라테이블 — 자연에서 한 접시로':'Tamna Table — From nature to the table'
};
