const state = { edition: "chabad", service: "shacharit", section: 0, textSize: 1.18 };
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
const sefariaRefs = {
  chabad: {
    shacharit: [
      null,
      "Weekday Siddur Chabad, Shacharit, Tzitzit and Tallit",
      "Weekday Siddur Chabad, Shacharit, Tefillin",
      "Weekday Siddur Chabad, Shacharit, Morning Prayer",
      "Weekday Siddur Chabad, Shacharit, Pesukei Dezimra",
      "Weekday Siddur Chabad, Shacharit, Blessings of the Shema",
      "Weekday Siddur Chabad, Shacharit, The Amidah",
      "Weekday Siddur Chabad, Shacharit, Tachnun",
      "Weekday Siddur Chabad, Shacharit, Torah Reading",
      "Weekday Siddur Chabad, Shacharit, Ashrei Uva LeZion",
      "Weekday Siddur Chabad, Shacharit, Song of the Day",
      "Weekday Siddur Chabad, Shacharit, Kaveh",
      "Weekday Siddur Chabad, Shacharit, Aleinu",
      "Weekday Siddur Chabad, Shacharit, Six Remembrances"
    ],
    mincha: [
      "Weekday Siddur Chabad, Mincha, Ashrei",
      "Weekday Siddur Chabad, Mincha, Amidah",
      "Weekday Siddur Chabad, Mincha, Tachanun",
      "Weekday Siddur Chabad, Mincha, Aleinu"
    ],
    maariv: ["Weekday Siddur Chabad, Maariv"]
  },
  ashkenaz: {
    shacharit: [
      null,
      "Siddur Ashkenaz, Weekday, Shacharit, Preparatory Prayers, Tzitzit",
      "Siddur Ashkenaz, Weekday, Shacharit, Preparatory Prayers, Tefillin",
      "Siddur Ashkenaz, Weekday, Shacharit, Preparatory Prayers",
      "Siddur Ashkenaz, Weekday, Shacharit, Pesukei Dezimra",
      "Siddur Ashkenaz, Weekday, Shacharit, Blessings of the Shema",
      "Siddur Ashkenaz, Weekday, Shacharit, Amidah",
      "Siddur Ashkenaz, Weekday, Shacharit, Concluding Prayers",
      "Siddur Ashkenaz, Weekday, Shacharit, Torah Reading",
      "Siddur Ashkenaz, Weekday, Shacharit, Concluding Prayers",
      "Siddur Ashkenaz, Weekday, Shacharit, Song of the Day",
      "Siddur Ashkenaz, Weekday, Shacharit, Concluding Prayers",
      "Siddur Ashkenaz, Weekday, Shacharit, Concluding Prayers",
      "Siddur Ashkenaz, Weekday, Shacharit, Six Remembrances"
    ],
    mincha: [
      "Siddur Ashkenaz, Weekday, Minchah, Ashrei",
      "Siddur Ashkenaz, Weekday, Minchah, Amidah",
      "Siddur Ashkenaz, Weekday, Minchah, Post Amidah, Tachanun",
      "Siddur Ashkenaz, Weekday, Minchah, Aleinu"
    ],
    maariv: ["Siddur Ashkenaz, Weekday, Maariv"]
  }
};

function apiUrl(ref) {
  // Sefaria's current API is v3. Request Hebrew and English explicitly so
  // the app does not mistake a single-language response for a complete entry.
  return "https://www.sefaria.org/api/v3/texts/" + encodeURIComponent(ref) +
    "?version=hebrew&version=english&fill_in_missing_segments=1&return_format=text_only";
}

function stripMarkup(value) {
  const el = document.createElement("div");
  el.innerHTML = String(value ?? "").replace(/<br\s*\/?\s*>/gi, "\n").replace(/<\/(p|div|li)>/gi, "\n");
  return (el.textContent || "").replace(/\u00a0/g, " ").trim();
}
function flattenText(value) {
  if (Array.isArray(value)) return value.map(flattenText).filter(Boolean).join("\n");
  if (value && typeof value === "object") {
    if (typeof value.text === "string") return stripMarkup(value.text);
    return Object.values(value).map(flattenText).filter(Boolean).join("\n");
  }
  return typeof value === "string" ? stripMarkup(value) : "";
}
async function getSefariaLeafText(ref) {
  const url = apiUrl(ref);
  const cacheName = "siddur-text-cache-v3";
  if ("caches" in window) {
    const cache = await caches.open(cacheName);
    const saved = await cache.match(url);
    if (!navigator.onLine && saved) return saved.json();
  }
  try {
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) {
      let detail = "";
      try { const problem = await response.json(); detail = problem.error || problem.message || ""; } catch (_) {}
      throw new Error("Sefaria returned HTTP " + response.status + (detail ? ": " + detail : ""));
    }
    const data = await response.json();
    if (data.error) throw new Error(data.error);
    const versions = Array.isArray(data.versions) ? data.versions : [];
    const hasHebrew = versions.some(v => /^he(brew)?$/i.test(v.language || v.languageFamilyName || ""));
    const hasEnglish = versions.some(v => /^en(glish)?$/i.test(v.language || v.languageFamilyName || ""));
    if (!hasHebrew && !hasEnglish && !data.he && !data.text && !data.heText) {
      const warning = Array.isArray(data.warnings) && data.warnings.length ? " " + data.warnings.map(w => w.message || w).join(" ") : "";
      throw new Error("Sefaria did not return a Hebrew or English text version." + warning);
    }
    if ("caches" in window) {
      const cache = await caches.open(cacheName);
      await cache.put(url, new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } }));
    }
    return data;
  } catch (error) {
    if ("caches" in window) {
      const cache = await caches.open(cacheName);
      const saved = await cache.match(url);
      if (saved) return saved.json();
    }
    throw error;
  }
}

// Resolve complex Sefaria headings by inspecting the index schema.
// Sefaria rejects SchemaNode refs at the text endpoint; only leaf nodes contain text.
function primaryNodeTitle(node) {
  const titles = Array.isArray(node?.titles) ? node.titles : [];
  const preferred = titles.find(t => t.lang === "en" && t.primary) ||
    titles.find(t => t.lang === "en") || titles.find(t => t.primary) || titles[0];
  return preferred?.text || node?.key || "";
}
function schemaChildren(node) {
  return Array.isArray(node?.nodes) ? node.nodes : [];
}
async function getSchemaLeafRefs(ref) {
  const pieces = ref.split(",").map(s => s.trim());
  const indexTitle = pieces.shift();
  const indexPath = encodeURIComponent(indexTitle.replace(/ /g, "_"));
  const response = await fetch("https://www.sefaria.org/api/v2/raw/index/" + indexPath, {
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error("Sefaria index lookup failed (HTTP " + response.status + ").");
  const index = await response.json();
  let node = index.schema;
  let path = indexTitle;
  for (const piece of pieces) {
    const child = schemaChildren(node).find(n =>
      n.key === piece || primaryNodeTitle(n) === piece ||
      (Array.isArray(n.titles) && n.titles.some(t => t.text === piece))
    );
    if (!child) throw new Error("Could not locate the '" + piece + "' section in Sefaria's index schema.");
    node = child;
    path += ", " + primaryNodeTitle(child);
  }
  async function collect(current, currentPath, depth) {
    if (depth > 10) throw new Error("Sefaria section nesting is deeper than expected.");
    const type = current.nodeType || current.node_type;
    const children = schemaChildren(current);
    if (type === "JaggedArrayNode" || !children.length) return [currentPath];
    const leaves = [];
    for (const child of children) {
      leaves.push(...await collect(child, currentPath + ", " + primaryNodeTitle(child), depth + 1));
    }
    return leaves;
  }
  return collect(node, path, 0);
}
async function getSefariaText(ref, depth = 0) {
  if (depth > 8) throw new Error("Sefaria section nesting is deeper than expected.");
  // First use the reference metadata endpoint. If it does not identify a SchemaNode,
  // consult the v2 index schema, which explicitly represents complex text trees.
  let leafRefs = null;
  const refPath = encodeURIComponent(ref.replace(/ /g, "_")).replace(/%2C/gi, ",");
  try {
    const response = await fetch("https://www.sefaria.org/api/ref/" + refPath, {
      headers: { Accept: "application/json" }
    });
    if (response.ok) {
      const info = await response.json();
      // A SchemaNode's children from /api/ref are display labels, not
      // guaranteed complete Sefaria refs. Resolve the actual tree from the
      // v2 index schema below instead of constructing invalid child refs.
      if (info.node_type === "JaggedArrayNode") {
        return getSefariaLeafText(ref);
      }
    }
  } catch (_) {}
  if (!leafRefs) {
    try {
      leafRefs = await getSchemaLeafRefs(ref);
    } catch (schemaError) {
      throw new Error("Could not resolve this Sefaria section into individual prayers. " + schemaError.message);
    }
  }
  const combined = new Map();
  for (const leafRef of leafRefs) {
    const data = await getSefariaText(leafRef, depth + 1);
    const versions = Array.isArray(data.versions) ? data.versions : [];
    for (const version of versions) {
      const language = version.language || version.languageFamilyName || "";
      const key = language.toLowerCase();
      const text = flattenText(version.text);
      if (!text) continue;
      if (!combined.has(key)) combined.set(key, { ...version, text });
      else combined.get(key).text += "\\n" + text;
    }
    if (!versions.length) {
      if (data.he) {
        const text = flattenText(data.he);
        if (!combined.has("hebrew")) combined.set("hebrew", { language: "he", text });
        else combined.get("hebrew").text += "\\n" + text;
      }
      const englishValue = data.text || data.en;
      if (englishValue) {
        const text = flattenText(englishValue);
        if (!combined.has("english")) combined.set("english", { language: "en", text });
        else combined.get("english").text += "\\n" + text;
      }
    }
  }
  if (!combined.size) throw new Error("Sefaria's section structure was found, but no Hebrew or English prayer text was returned.");
  return { book: ref, ref, versions: Array.from(combined.values()), combinedSections: leafRefs };
}
function renderSefariaSection(data, ref) {
  const versions = Array.isArray(data.versions) ? data.versions : [];
  const hebrewVersion = versions.find(v => /^he(brew)?$/i.test(v.language || v.languageFamilyName || ""));
  const englishVersion = versions.find(v => /^en(glish)?$/i.test(v.language || v.languageFamilyName || ""));
  const hebrew = flattenText(hebrewVersion?.text ?? data.he ?? data.heText ?? data.hebrew ?? "");
  const english = flattenText(englishVersion?.text ?? data.text ?? data.en ?? data.english ?? "");
  if (!hebrew && !english) throw new Error("No prayer text was returned for this section.");
  const title = data.book || data.ref || ref;
  const sourceUrl = "https://www.sefaria.org/" + encodeURIComponent(ref).replace(/%20/g, "_");
  const sourceNote = versions.length
    ? versions.map(v => v.versionTitle).filter(Boolean).join(" · ")
    : "Sefaria Library";
  return `<section class="prayer-entry">
    <h4 class="prayer-title">${escapeHTML(title)}</h4>
    ${hebrew ? `<div class="prayer-block"><h5>Hebrew</h5><p class="hebrew-text" dir="rtl" lang="he">${escapeHTML(hebrew).replace(/\n/g, "<br>")}</p></div>` : `<p class="content-status">A Hebrew version is not available for this section.</p>`}
    ${english ? `<div class="prayer-block"><h5>English translation</h5><p class="english-text">${escapeHTML(english).replace(/\n/g, "<br>")}</p></div>` : `<p class="content-status">An English translation is not available for this section.</p>`}
    <p class="prayer-note">Source: ${escapeHTML(sourceNote)}. <a href="${sourceUrl}" target="_blank" rel="noopener">Open source and edition details</a>. Check each edition's license before redistribution.</p>
  </section>`;
}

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
function render() {
  const service = services[state.service];
  document.querySelectorAll(".service-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.service === state.service));
  sectionLinks.innerHTML = "";
  service.sections.forEach((name, i) => {
    const btn = document.createElement("button");
    btn.className = "section-link" + (i === state.section ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", () => { state.section = i; render(); });
    sectionLinks.appendChild(btn);
  });
  const section = service.sections[state.section];
  let content = `<p class="eyebrow">${editionInfo[state.edition].title.toUpperCase()} EDITION · ${service.en.toUpperCase()}</p><h3>${escapeHTML(section)}</h3><p class="hebrew-label" dir="rtl" lang="he">${service.he}</p>`;
  if (state.service === "shacharit" && state.section === 0) {
    content += `<p class="section-intro">Opening blessings. Hebrew with vowel points is followed by an English translation.</p>`;
    content += morningBlessings.map(renderPrayer).join("");
    prayerContent.innerHTML = content;
  } else if (state.service === "shacharit" && state.section === 1) {
    content += `<p class="section-intro">Tzitzit and tallit blessings. These core blessings are bundled in the app and available offline.</p>`;
    content += window.prayerContentData.shared.tzitzitTallit.map(renderPrayer).join("");
    prayerContent.innerHTML = content;
  } else if (state.service === "shacharit" && state.section === 2) {
    content += `<p class="section-intro">Tefillin blessings. The Chabad and Ashkenazi customs differ in whether a second blessing is recited over the head tefillin.</p>`;
    content += window.prayerContentData.tefillin[state.edition].map(renderPrayer).join("");
    content += `<p class="content-status">This first bundled section contains the relevant blessing or blessings; Baruch Shem appears only in the Ashkenazi sequence. The accompanying preparatory kavvanah and the full Torah passages associated with tefillin are still being checked and will be added separately.</p>`;
    prayerContent.innerHTML = content;
  } else if (state.service === "kaddish") {
    content += `<p class="section-intro">The four Kaddish forms in the selected nusach.</p>`;
    content += renderPrayer(kaddishTexts[state.edition][state.section]);
    prayerContent.innerHTML = content;
  } else {
    const refs = sefariaRefs[state.edition]?.[state.service] || [];
    const ref = refs[state.section];
    if (!ref) {
      content += `<div class="content-status"><strong>This section is not available yet.</strong><p>We are keeping this section clearly marked rather than displaying incomplete or invented prayer text.</p></div>`;
      prayerContent.innerHTML = content;
    } else {
      content += `<p class="section-intro">Loading the complete text for this section from Sefaria. Once opened, it is saved on this phone for offline reading.</p><div class="content-status" id="textLoading">Loading prayer text…</div>`;
      prayerContent.innerHTML = content;
      const requestedService = state.service, requestedSection = state.section, requestedEdition = state.edition;
      getSefariaText(ref).then(data => {
        if (state.service !== requestedService || state.section !== requestedSection || state.edition !== requestedEdition) return;
        const loaded = renderSefariaSection(data, ref);
        prayerContent.innerHTML = `<p class="eyebrow">${editionInfo[state.edition].title.toUpperCase()} EDITION · ${service.en.toUpperCase()}</p><h3>${escapeHTML(section)}</h3><p class="hebrew-label" dir="rtl" lang="he">${service.he}</p>${loaded}`;
      }).catch(error => {
        if (state.service !== requestedService || state.section !== requestedSection || state.edition !== requestedEdition) return;
        const loading = document.getElementById("textLoading");
        if (loading) loading.innerHTML = `<strong>Could not load this prayer right now.</strong><p>${escapeHTML(error.message)} If you have opened this section before, try again while online so it can be saved for offline use.</p><p><a href="https://www.sefaria.org/${encodeURIComponent(ref).replace(/%20/g, "_")}" target="_blank" rel="noopener">Open this prayer on Sefaria</a></p>`;
      });
    }
  }
  document.documentElement.style.setProperty("--prayer-size", state.textSize + "rem");
}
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
