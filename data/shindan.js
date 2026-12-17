// Internet Age quiz, written separately for each audience.
// Each option carries a year; the result is the average year of the player's picks.
// Results: the first tier whose"max" is above the average wins.
window.SHINDAN = {
  hashtag: { en:"#InternetAge", ja:"#ネット年齢診断", zh:"#網路年齡測驗" },
  en: {
    questions: [
      { q:"Your first way of chatting online?", o: [["MSN / AIM Messenger", 2001], ["Facebook Messenger", 2011], ["WhatsApp", 2014], ["Discord", 2019]] },
      { q:"The first video site you binged?", o: [["Vine", 2013], ["Early YouTube", 2006], ["TikTok", 2019], ["Twitch", 2015]] },
      { q:"Your go-to way to take selfies?", o: [["Flip phone camera", 2004], ["Instagram filters", 2011], ["Snapchat dog filter", 2016], ["BeReal", 2022]] },
      { q:"The phone game you were obsessed with?", o: [["Angry Birds", 2010], ["Snake on a Nokia", 2000], ["Among Us", 2020], ["Fortnite", 2018]] },
      { q:"How did you get new music?", o: [["Burning CDs / iPod", 2004], ["YouTube music videos", 2009], ["Spotify playlists", 2015], ["TikTok sounds", 2021]] },
      { q:"Which meme feels most like home?", o: [["Rickroll", 2007], ["Dancing baby / All your base", 2001], ["Doge", 2013], ["Skibidi anything", 2023]] },
      { q:"How do you laugh in a text?", o: [["XD", 2008], ["lol / ROFL :)", 2002], ["", 2015], ["", 2021]] },
      { q:"Where did you hang out online?", o: [["MySpace / forums", 2005], ["Tumblr", 2011], ["Twitter", 2014], ["Discord servers", 2019]] }
    ],
    tiers: [
      { max: 2006, emoji:"", title:"Dial-up Legend", desc:"You remember the modem noise. You were online before it was cool, and you have the away messages to prove it." },
      { max: 2010, emoji:"", title:"MySpace-era Original", desc:"Top 8 drama, custom profile songs and burned CDs. You built the internet's personality." },
      { max: 2014, emoji:"", title:"Smartphone Pioneer", desc:"You were there when apps took over. Angry Birds, Instagram filters and the first great memes." },
      { max: 2018, emoji:"", title:"Peak Feed Native", desc:"Stories, streaks and perfectly curated feeds. You know exactly how the algorithm feels." },
      { max: 9999, emoji:"", title:"Algorithm Child", desc:"For You Page fluent. You speak in sounds, skulls and inside jokes the rest of us need explained." }
    ]
  },
  ja: {
    questions: [
      { q:"最初に使ったネットの連絡手段は？", o: [["ガラケーのメール", 2001], ["mixiメッセージ", 2007], ["LINE", 2013], ["インスタのDM", 2019]] },
      { q:"最初にハマった動画サイトは？", o: [["ニコニコ動画", 2008], ["YouTube", 2012], ["MixChannel / Vine", 2015], ["TikTok", 2019]] },
      { q:"自己紹介といえば？", o: [["前略プロフィール", 2005], ["mixiのプロフ", 2008], ["Twitterのbio", 2012], ["インスタのプロフ", 2017]] },
      { q:"一番ハマったスマホ/ケータイゲームは？", o: [["パズドラ", 2013], ["モバゲー・GREE", 2008], ["ウマ娘", 2021], ["ポケモンGO", 2016]] },
      { q:"笑うときの打ち方は？", o: [["(^_^) や (*´∀`)", 2002], ["ｗｗｗ", 2009], ["草", 2016], [" や", 2021]] },
      { q:"音楽はどうやって聴いてた？", o: [["着うた", 2005], ["ボカロ・初音ミク", 2009], ["YouTubeの歌ってみた", 2013], ["サブスク", 2019]] },
      { q:"写真の盛り方は？", o: [["プリクラ＋デコメ", 2005], ["インスタの加工", 2013], ["SNOWの顔加工", 2017], ["BeReal（盛らない）", 2022]] },
      { q:"ネットのたまり場は？", o: [["2ちゃんねる", 2003], ["mixiコミュ", 2007], ["Twitter（現X）", 2012], ["Discord", 2020]] }
    ],
    tiers: [
      { max: 2006, emoji:"", title:"ガラケー黎明期の住人", desc:"パケ放題前からネットにいた古参。顔文字と前略プロフでネット文化を作ってきた世代。" },
      { max: 2010, emoji:"", title:"mixi・ニコ動世代", desc:"足あと、コミュ、弾幕コメント。ネットが「みんなの居場所」だった時代を知る人。" },
      { max: 2014, emoji:"", title:"スマホ第一世代", desc:"LINEとパズドラで青春を過ごした人。アプリが生活を変える瞬間を見届けた世代。" },
      { max: 2018, emoji:"", title:"インスタ映え世代", desc:"加工とストーリーズはお手のもの。タイムラインの空気を読むプロ。" },
      { max: 9999, emoji:"", title:"TikTokネイティブ", desc:"おすすめ欄が実家。流行りの音源とミームを一瞬で理解する最新型。" }
    ]
  },
  zh: {
    questions: [
      { q:"你第一個用來聊天的工具是？", o: [["MSN", 2003], ["Facebook Messenger", 2010], ["LINE", 2013], ["IG 私訊", 2019]] },
      { q:"你最早經營的個人頁面是？", o: [["無名小站相簿", 2005], ["痞客邦部落格", 2008], ["Facebook 動態", 2011], ["IG 限動", 2018]] },
      { q:"你常逛的討論區是？", o: [["PTT", 2004], ["巴哈姆特", 2008], ["Dcard", 2015], ["Threads（脆）", 2023]] },
      { q:"讓你最入迷的遊戲是？", o: [["開心農場", 2009], ["楓之谷 / RO", 2004], ["原神", 2020], ["神魔之塔", 2013]] },
      { q:"打字時你怎麼笑？", o: [["^_^", 2001], ["XDDD", 2007], ["笑死", 2016], [" /", 2021]] },
      { q:"你都怎麼聽音樂？", o: [["買 CD、下載 MP3", 2002], ["KKBOX", 2008], ["YouTube", 2013], ["Spotify", 2018]] },
      { q:"你拍照怎麼修圖？", o: [["數位相機直出", 2004], ["美圖秀秀", 2010], ["IG 濾鏡", 2014], ["限動貼圖＋特效", 2019]] },
      { q:"你最常看的影片是？", o: [["無名影音", 2006], ["YouTuber 頻道", 2012], ["直播", 2016], ["短影音 Reels / TikTok", 2020]] }
    ],
    tiers: [
      { max: 2006, emoji:"", title:"撥接元老", desc:"你聽過數據機的連線聲，MSN 暱稱是你的心情日記，網路文化有你一份功勞。" },
      { max: 2010, emoji:"", title:"無名小站世代", desc:"相簿、留言板、部落格自訂背景音樂。你經歷過網路最有個性的年代。" },
      { max: 2014, emoji:"", title:"臉書世代", desc:"開心農場偷菜、打卡按讚。你見證了智慧型手機改變一切的瞬間。" },
      { max: 2018, emoji:"", title:"IG 世代", desc:"濾鏡、限動、版面配色你都很講究，最懂怎麼經營自己的形象。" },
      { max: 9999, emoji:"", title:"短影音原住民", desc:"推薦頁就是你家。最新的梗和音樂你永遠第一個知道。" }
    ]
  }
};
