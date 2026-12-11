const state = { edition: "chabad", service: "shacharit", section: 0, textSize: 1.18, readMode: "section" };
const services = {
  shacharit: {
    en: "Shacharit", he: "שַׁחֲרִית",
    sections: ["Morning blessings", "Tzitzit and Tallit", "Tefillin", "Opening prayers and Hodu", "Pesukei Dezimra", "Blessings of the Shema and Shema", "Amidah", "Tachanun", "Torah reading", "Ashrei and Uva LeZion", "Song of the Day", "Kaveh", "Aleinu", "Six Remembrances"]
  },
  mincha: {
    en: "Mincha", he: "מִנְחָה",
    sections: ["Ashrei", "Amidah", "Tachanun", "Aleinu"]
  },
  maariv: {
    en: "Maariv", he: "מַעֲרִיב",
    sections: ["Complete weekday Maariv"]
  },
  kaddish: {
    en: "Kaddish", he: "קַדִּישׁ",
    sections: ["Chatzi Kaddish (Half Kaddish)", "Kaddish Shalem (Full Kaddish)", "Kaddish Yatom (Mourner’s Kaddish)", "Kaddish D’Rabbanan (Rabbis’ Kaddish)"]
  }
};

const editionInfo = {
  chabad: { title: "Chabad", subtitle: "נוסח חב״ד" },
  ashkenaz: { title: "Ashkenazi", subtitle: "נוסח אשכנז" }
};

// First verified content milestone: shared opening prayers used in weekday
// Shacharit. English renderings below are original translations for this project.
const morningBlessings = [
  {
    title: "Modeh Ani",
    heTitle: "מוֹדֶה אֲנִי",
    note: "Recited upon waking, before washing the hands.",
    hebrew: "מוֹדֶה אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה. רַבָּה אֱמוּנָתֶךָ.",
    english: "I give thanks before You, living and eternal King, for You have mercifully restored my soul within me. Great is Your faithfulness."
  },
  {
    title: "Al Netilat Yadayim",
    heTitle: "עַל נְטִילַת יָדַיִם",
    note: "The blessing for ritual hand-washing, recited according to the applicable halachic practice.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who has made us holy through Your commandments and instructed us concerning the washing of the hands."
  },
  {
    title: "Asher Yatzar",
    heTitle: "אֲשֶׁר יָצַר",
    note: "The blessing traditionally recited after using the bathroom.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים, חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם וְלַעֲמֹד לְפָנֶיךָ אֲפִילוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who formed the human being with wisdom and created within us many openings and cavities. It is known before Your glorious throne that if even one of them were blocked, or if even one were opened when it should remain closed, we could not endure and stand before You even for a single hour. Blessed are You, Adonai, who heals all flesh and acts wondrously."
  },
  {
    title: "Elohai Neshamah",
    heTitle: "אֱלֹהַי נְשָׁמָה",
    note: "A prayer of gratitude for the soul.",
    hebrew: "אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה הִיא. אַתָּה בְרָאתָהּ, אַתָּה יְצַרְתָּהּ, אַתָּה נְפַחְתָּהּ בִּי, וְאַתָּה מְשַׁמְּרָהּ בְּקִרְבִּי. וְאַתָּה עָתִיד לִטְּלָהּ מִמֶּנִּי וּלְהַחֲזִירָהּ בִּי לֶעָתִיד לָבוֹא. כָּל זְמַן שֶׁהַנְּשָׁמָה בְּקִרְבִּי מוֹדֶה אֲנִי לְפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, רִבּוֹן כָּל הַמַּעֲשִׂים, אֲדוֹן כָּל הַנְּשָׁמוֹת. בָּרוּךְ אַתָּה יְיָ, הַמַּחֲזִיר נְשָׁמוֹת לִפְגָרִים מֵתִים.",
    english: "My God, the soul You placed within me is pure. You created it, You formed it, You breathed it into me, and You preserve it within me. In the future You will take it from me and restore it to me in the time to come. As long as the soul is within me, I give thanks before You, Adonai my God and God of my ancestors, Master of all works, Sovereign of all souls. Blessed are You, Adonai, who restores souls to lifeless bodies."
  },
  {
    title: "Hanoten Lasechvi Vinah",
    heTitle: "הַנּוֹתֵן לַשֶּׂכְוִי בִינָה",
    note: "The blessing for the understanding given to the heart to distinguish day from night.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַנּוֹתֵן לַשֶּׂכְוִי בִינָה לְהַבְחִין בֵּין יוֹם וּבֵין לָיְלָה.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who gives the heart understanding to distinguish between day and night."
  },
  {
    title: "Pokeach Ivrim",
    heTitle: "פּוֹקֵחַ עִוְרִים",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, פּוֹקֵחַ עִוְרִים.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who gives sight to the blind."
  },
  {
    title: "Matir Asurim",
    heTitle: "מַתִּיר אֲסוּרִים",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, מַתִּיר אֲסוּרִים.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who frees those who are bound."
  },
  {
    title: "Zokef Kefufim",
    heTitle: "זוֹקֵף כְּפוּפִים",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, זוֹקֵף כְּפוּפִים.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who straightens those who are bent."
  },
  {
    title: "Malbish Arumim",
    heTitle: "מַלְבִּישׁ עֲרֻמִּים",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, מַלְבִּישׁ עֲרֻמִּים.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who clothes the naked."
  },
  {
    title: "Roka Ha'aretz Al Hamayim",
    heTitle: "רוֹקַע הָאָרֶץ עַל הַמָּיִם",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, רוֹקַע הָאָרֶץ עַל הַמָּיִם.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who spreads the earth over the waters."
  },
  {
    title: "Hamechin Mitzadei Gaver",
    heTitle: "הַמֵּכִין מִצְעֲדֵי גָבֶר",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמֵּכִין מִצְעֲדֵי גָבֶר.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who guides the steps of human beings."
  },
  {
    title: "She'asah Li Kol Tzorki",
    heTitle: "שֶׁעָשָׂה לִי כָּל צָרְכִּי",
    note: "Traditionally associated with putting on shoes; its recitation follows the practice of one's community.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה לִי כָּל צָרְכִּי.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who provides all my needs."
  },
  {
    title: "Ozer Yisrael Bigvurah",
    heTitle: "אוֹזֵר יִשְׂרָאֵל בִּגְבוּרָה",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אוֹזֵר יִשְׂרָאֵל בִּגְבוּרָה.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who girds Israel with strength."
  },
  {
    title: "Oter Yisrael Betifarah",
    heTitle: "עוֹטֵר יִשְׂרָאֵל בְּתִפְאָרָה",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עוֹטֵר יִשְׂרָאֵל בְּתִפְאָרָה.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who crowns Israel with splendor."
  },
  {
    title: "Birkat HaTorah — La'asok Bedivrei Torah",
    heTitle: "לַעֲסוֹק בְּדִבְרֵי תוֹרָה",
    note: "The first blessing before Torah study.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לַעֲסוֹק בְּדִבְרֵי תוֹרָה.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who has made us holy through Your commandments and instructed us to engage in words of Torah."
  },
  {
    title: "Birkat HaTorah — Veha'arev Na",
    heTitle: "וְהַעֲרֶב נָא",
    hebrew: "וְהַעֲרֶב נָא יְיָ אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִיפִיּוֹת עַמְּךָ בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי צֶאֱצָאֵינוּ וְצֶאֱצָאֵי עַמְּךָ בֵּית יִשְׂרָאֵל, כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתֶךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה יְיָ, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.",
    english: "Please, Adonai our God, make the words of Your Torah sweet in our mouths and in the mouths of Your people, the House of Israel. May we, our descendants, and the descendants of Your people, all know Your Name and study Your Torah for its own sake. Blessed are You, Adonai, who teaches Torah to Your people Israel."
  },
  {
    title: "Birkat HaTorah — Asher Bachar Banu",
    heTitle: "אֲשֶׁר בָּחַר בָּנוּ",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ. בָּרוּךְ אַתָּה יְיָ, נוֹתֵן הַתּוֹרָה.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who chose us from among all peoples and gave us the Torah. Blessed are You, Adonai, who gives the Torah."
  }

];


// Kaddish texts: Chabad and Ashkenazi nuschaot are kept distinct.
// Congregational responses are identified in the English notes; Hebrew prayer text
// is presented with nikud. Seasonal substitutions are explained in the notes.
const kaddishTexts = {
  chabad: [
    {
      title: "Chatzi Kaddish (Half Kaddish)", heTitle: "חֲצִי קַדִּישׁ",
      note: "The opening Kaddish, recited by the prayer leader at designated points. The congregation answers Amen after the opening and after “וְאִמְרוּ אָמֵן,” and joins the response “יְהֵא שְׁמֵהּ רַבָּא.”",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ, וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom, bring forth His redemption, and bring near the coming of His anointed one.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen."
    },
    {
      title: "Kaddish Shalem (Full Kaddish)", heTitle: "קַדִּישׁ שָׁלֵם",
      note: "The full Kaddish includes the additional “תִּתְקַבַּל” passage, asking that the prayers of Israel be accepted. The prayer leader recites it; the congregation responds at the indicated points.",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ, וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nתִּתְקַבַּל צְלוֹתְהוֹן וּבָעוּתְהוֹן דְּכָל בֵּית יִשְׂרָאֵל קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים טוֹבִים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom, bring forth His redemption, and bring near the coming of His anointed one.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nMay the prayers and supplications of the entire House of Israel be accepted before their Father in Heaven; and say, Amen.\\nMay there be abundant peace from Heaven and good life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    },
    {
      title: "Kaddish Yatom (Mourner’s Kaddish)", heTitle: "קַדִּישׁ יָתוֹם",
      note: "The Mourner’s Kaddish is recited by mourners at designated points of the service in the presence of a minyan. Chabad wording includes “וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.”",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ, וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים טוֹבִים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom, bring forth His redemption, and bring near the coming of His anointed one.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nMay there be abundant peace from Heaven and good life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    },
    {
      title: "Kaddish D’Rabbanan (Rabbis’ Kaddish)", heTitle: "קַדִּישׁ דְּרַבָּנָן",
      note: "Recited after passages of Torah study at designated points. This version includes the complete paragraph beginning עַל יִשְׂרָאֵל וְעַל רַבָּנָן. In the Chabad wording, the opening also includes the redemption and Moshiach phrase.",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ, וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nעַל יִשְׂרָאֵל וְעַל רַבָּנָן, וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַּלְמִידֵיהוֹן, וְעַל כָּל מָאן דְּעָסְקִין בְּאוֹרַיְתָא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לְהוֹן וּלְכוֹן שְׁלָמָא רַבָּא, חִנָּא וְחִסְדָּא וְרַחֲמִין, וְחַיִּין אֲרִיכִין, וּמְזוֹנָא רְוִיחָא וּפוּרְקָנָא, מִן קֳדָם אֲבוּהוֹן דְּבִשְׁמַיָּא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים טוֹבִים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom, bring forth His redemption, and bring near the coming of His anointed one.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nUpon Israel, upon the sages, their disciples, the disciples of their disciples, and all who occupy themselves with Torah, here and everywhere: may there be abundant peace, grace, kindness, compassion, long life, ample sustenance, and deliverance for them and for you, from their Father in Heaven; and say, Amen.\\nMay there be abundant peace from Heaven and good life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    }
  ],
  ashkenaz: [
    {
      title: "Chatzi Kaddish (Half Kaddish)", heTitle: "חֲצִי קַדִּישׁ",
      note: "The opening Kaddish, recited by the prayer leader at designated points. The congregation answers Amen after the opening and after “וְאִמְרוּ אָמֵן,” and joins the response “יְהֵא שְׁמֵהּ רַבָּא.”",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen."
    },
    {
      title: "Kaddish Shalem (Full Kaddish)", heTitle: "קַדִּישׁ שָׁלֵם",
      note: "The full Kaddish includes the additional “תִּתְקַבַּל” passage, asking that the prayers of Israel be accepted. The prayer leader recites it; the congregation responds at the indicated points.",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nתִּתְקַבַּל צְלוֹתְהוֹן וּבָעוּתְהוֹן דְּכָל בֵּית יִשְׂרָאֵל קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעוֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nMay the prayers and supplications of the entire House of Israel be accepted before their Father in Heaven; and say, Amen.\\nMay there be abundant peace from Heaven and life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    },
    {
      title: "Kaddish Yatom (Mourner’s Kaddish)", heTitle: "קַדִּישׁ יָתוֹם",
      note: "The Mourner’s Kaddish is recited by mourners at designated points of the service in the presence of a minyan. This Ashkenazi wording does not include the Chabad phrase “וְיַצְמַח פּוּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ.”",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעוֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nMay there be abundant peace from Heaven and life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    },
    {
      title: "Kaddish D’Rabbanan (Rabbis’ Kaddish)", heTitle: "קַדִּישׁ דְּרַבָּנָן",
      note: "Recited after passages of Torah study at designated points. This includes the complete paragraph beginning עַל יִשְׂרָאֵל וְעַל רַבָּנָן.",
      hebrew: "יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא.\\nבְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ.\\nבְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.\\nיִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא.\\nלְעֵלָּא מִן כָּל בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחָמָתָא דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן.\\nעַל יִשְׂרָאֵל וְעַל רַבָּנָן, וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַּלְמִידֵיהוֹן, וְעַל כָּל מָאן דְּעָסְקִין בְּאוֹרַיְתָא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לְהוֹן וּלְכוֹן שְׁלָמָא רַבָּא, חִנָּא וְחִסְדָּא וְרַחֲמִין, וְחַיִּין אֲרִיכִין, וּמְזוֹנָא רְוִיחָא וּפוּרְקָנָא, מִן קֳדָם אֲבוּהוֹן דְּבִשְׁמַיָּא, וְאִמְרוּ אָמֵן.\\nיְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.\\nעוֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.",
      english: "Exalted and sanctified be His great Name.\\nIn the world which He created according to His will; may He establish His kingdom.\\nIn your lifetime and in your days, and in the lifetime of the entire House of Israel, speedily and soon; and say, Amen.\\nMay His great Name be blessed forever and for all eternity.\\nBlessed, praised, glorified, exalted, uplifted, honored, elevated, and lauded be the Name of the Holy One, blessed is He.\\nAbove all blessings, songs, praises, and consolations spoken in the world; and say, Amen.\\nUpon Israel, upon the sages, their disciples, the disciples of their disciples, and all who occupy themselves with Torah, here and everywhere: may there be abundant peace, grace, kindness, compassion, long life, ample sustenance, and deliverance for them and for you, from their Father in Heaven; and say, Amen.\\nMay there be abundant peace from Heaven and life for us and for all Israel; and say, Amen.\\nMay He who makes peace in His heavens make peace for us and for all Israel; and say, Amen."
    }
  ]
};

// Sefaria's public text API supplies complete siddur sections on demand.
// Opened sections are cached locally so they remain available offline on this device.
// Each text is linked back to its source; verify each edition's current license before
// distributing a public copy of the app.
const welcome = document.getElementById("welcome");
const reader = document.getElementById("reader");
const prayerContent = document.getElementById("prayerContent");
const sectionLinks = document.getElementById("sectionLinks");

function openEdition(edition) {
  state.edition = edition;
  state.service = "shacharit";
  state.section = 0;
  welcome.hidden = true;
  reader.hidden = false;
  document.getElementById("editionTitle").textContent = editionInfo[edition].title;
  document.getElementById("editionSubtitle").textContent = editionInfo[edition].subtitle;
  render();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[ch]));
}
function renderPrayer(item) {
  return `<section class="prayer-entry">
    <h4 class="prayer-title">${escapeHTML(item.title)} <span dir="rtl" lang="he">${escapeHTML(item.heTitle)}</span></h4>
    ${item.note ? `<p class="prayer-note">${escapeHTML(item.note)}</p>` : ""}
    <div class="prayer-block"><h5>Hebrew</h5><p class="hebrew-text" dir="rtl" lang="he">${escapeHTML(item.hebrew).replace(/\n/g, "<br>")}</p></div>
    <div class="prayer-block"><h5>English translation</h5><p class="english-text">${escapeHTML(item.english).replace(/\n/g, "<br>")}</p></div>
  </section>`;
}
function sectionMarkup(serviceKey, index, includeHeading = true) {
  const service = services[serviceKey];
  const section = service.sections[index];
  let content = includeHeading
    ? `<section class="continuous-section" id="section-${serviceKey}-${index}"><p class="eyebrow">${editionInfo[state.edition].title.toUpperCase()} EDITION · ${service.en.toUpperCase()}</p><h3>${escapeHTML(section)}</h3><p class="hebrew-label" dir="rtl" lang="he">${service.he}</p>`
    : "";
  if (serviceKey === "shacharit" && index === 0) {
    content += `<p class="section-intro">The weekday morning blessings and Torah blessings. Hebrew with vowel points is followed by an English translation.</p>` + morningBlessings.map(renderPrayer).join("");
  } else if (serviceKey === "shacharit" && index === 1) {
    content += `<p class="section-intro">Tzitzit and tallit blessings. These core blessings are bundled in the app and available offline.</p>` + window.prayerContentData.shared.tzitzitTallit.map(renderPrayer).join("");
  } else if (serviceKey === "shacharit" && index === 2) {
    content += `<p class="section-intro">Tefillin blessings. Chabad and Ashkenazi customs differ in whether a second blessing is recited over the head tefillin.</p>` + window.prayerContentData.tefillin[state.edition].map(renderPrayer).join("") + `<p class="content-status">The accompanying preparatory kavvanah and full Torah passages associated with tefillin are still being checked and will be added separately.</p>`;
  } else if (serviceKey === "shacharit" && index === 3) {
    content += `<p class="section-intro">Opening synagogue prayers and the Hodu song of thanksgiving, bundled for offline reading.</p>` + window.prayerContentData.shacharitOpening.map(renderPrayer).join("") + window.prayerContentData.shacharitHodu.map(renderPrayer).join("");
  } else if (serviceKey === "mincha" && index === 0) {
    content += `<p class="section-intro">The weekday Mincha Ashrei passage, bundled for offline reading.</p>` + window.prayerContentData.minchaAshrei.map(renderPrayer).join("");
  } else if (serviceKey === "kaddish") {
    content += `<p class="section-intro">The four Kaddish forms in the selected nusach.</p>` + renderPrayer(kaddishTexts[state.edition][index]);
  } else {
    content += `<div class="content-status"><strong>This prayer section is not bundled yet.</strong><p>We are preparing its complete Hebrew text and English translation. It will appear here when its verified offline prayer file is added. This app does not load prayer text from an outside service.</p></div>`;
  }
  return includeHeading ? content + "</section>" : content;
}
function render() {
  const service = services[state.service];
  document.querySelectorAll(".service-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.service === state.service));
  sectionLinks.innerHTML = "";
  const indexItems = state.readMode === "continuous"
    ? Object.entries(services).flatMap(([serviceKey, serviceItem]) => serviceItem.sections.map((name, i) => ({serviceKey, name, i})))
    : service.sections.map((name, i) => ({serviceKey:state.service, name, i}));
  indexItems.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "section-link" + (item.serviceKey === state.service && item.i === state.section ? " active" : "");
    btn.textContent = (state.readMode === "continuous" ? services[item.serviceKey].en + " · " : "") + item.name;
    btn.addEventListener("click", () => {
      state.service = item.serviceKey;
      state.section = item.i;
      if (state.readMode === "continuous") {
        render();
        document.getElementById("section-" + item.serviceKey + "-" + item.i)?.scrollIntoView({behavior:"smooth",block:"start"});
      } else {
        render();
        window.scrollTo({top:document.querySelector(".reader-layout").offsetTop - 12,behavior:"smooth"});
      }
    });
    sectionLinks.appendChild(btn);
  });
  const sectionMode = document.getElementById("sectionMode");
  const continuousMode = document.getElementById("continuousMode");
  sectionMode.classList.toggle("active", state.readMode !== "continuous");
  continuousMode.classList.toggle("active", state.readMode === "continuous");
  if (state.readMode === "continuous") {
    prayerContent.innerHTML = Object.entries(services).map(([serviceKey, serviceItem]) => `<div class="continuous-service"><h2>${escapeHTML(serviceItem.en)} <span dir="rtl" lang="he">${serviceItem.he}</span></h2>${serviceItem.sections.map((_, i) => sectionMarkup(serviceKey, i)).join("")}</div>`).join("");
  } else {
    prayerContent.innerHTML = sectionMarkup(state.service, state.section);
  }
  document.documentElement.style.setProperty("--prayer-size", state.textSize + "rem");
}
document.getElementById("sectionMode").addEventListener("click", () => { state.readMode = "section"; render(); });
document.getElementById("continuousMode").addEventListener("click", () => { state.readMode = "continuous"; render(); });
document.querySelectorAll(".edition-card").forEach(btn => btn.addEventListener("click", () => openEdition(btn.dataset.edition)));
document.querySelectorAll(".service-tab").forEach(btn => btn.addEventListener("click", () => { state.service = btn.dataset.service; state.section = 0; render(); }));
document.getElementById("switchEdition").addEventListener("click", () => openEdition(state.edition === "chabad" ? "ashkenaz" : "chabad"));
document.getElementById("backHome").addEventListener("click", () => { reader.hidden = true; welcome.hidden = false; window.scrollTo({top:0,behavior:"smooth"}); });
document.getElementById("homeLink").addEventListener("click", e => { e.preventDefault(); reader.hidden = true; welcome.hidden = false; });
document.getElementById("increaseText").addEventListener("click", () => { state.textSize = Math.min(1.8, state.textSize + .1); render(); });
document.getElementById("decreaseText").addEventListener("click", () => { state.textSize = Math.max(.9, state.textSize - .1); render(); });
const about = document.getElementById("aboutDialog");
document.getElementById("aboutLink").addEventListener("click", e => { e.preventDefault(); about.showModal(); });
document.getElementById("closeAbout").addEventListener("click", () => about.close());
let installPrompt;
const installButton = document.getElementById("installButton");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPrompt = e; installButton.hidden = false; });
installButton.addEventListener("click", async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true; });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
