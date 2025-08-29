// lib/data.ts
import { Manga, Book, RankItem } from './types';

export const BANNER_DATA: Manga[] = [
  { id: 'dabaozhutian', title: '《打爆诸天》更新至157节', coverUrl: 'https://mhfm9cnc.cdndm5.com/74/73785/20211203091819_880x385.jpg' },
  { id: 'wanxiangzhiwang', title: '《万相之王》更新至第一部完结公告节', coverUrl: 'https://mhfm8cnc.cdndm5.com/71/70702/20230806223026_880x385_118.jpg' },
  { id: 'qiandao-30', title: '《签到30天一拳爆星》更新至167节', coverUrl: 'https://mhfm2cnc.cdndm5.com/77/76421/20220318134540_880x385_100.jpg' },
];

export const ICON_NAV_DATA = [
  { name: '分类', icon: 'https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/index-menu-1.png', href: '#' },
  { name: '排行', icon: 'https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/index-menu-2.png', href: '#' },
  { name: '更新', icon: 'https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/index-menu-3.png', href: '#' },
  { name: '历史', icon: 'https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/index-menu-4.png', href: '#' },
];

export const HOME_PAGE_SECTIONS: { 
  title: string; 
  moreHref?: string; 
  type: 'grid-carousel' | 'vertical-carousel' | 'book-carousel' | 'ranking-tabs';
  mangas?: Manga[];
  books?: Book[];
  ranks?: { [key: string]: RankItem[] };
}[] = [
  {
    title: '强势安利', moreHref: '#', type: 'grid-carousel', mangas: [
      { id: 'shanhainizhan1', title: '山海逆战', coverUrl: 'https://mhfm3cnc.cdndm5.com/34/33991/20230623093146_320x246_41.jpg', subtitle: '山海世界，人与异兽谁胜谁负！', tag: '限时优惠' },
      { id: 'bailianchengshen2', title: '百炼成神', coverUrl: 'https://mhfm3cnc.cdndm5.com/84/83980/20230522002854_320x246_45.jpg', subtitle: '现身为卑微家奴的罗征，本身家中...' },
      { id: 'yaoshenji', title: '妖神记', coverUrl: 'https://mhfm9cnc.cdndm5.com/34/33771/20190114094346_320x246_33.jpg', subtitle: '妖灵世界，一切才刚开始' },
      { id: 'wozaiyijieyangnanshen', title: '我在异界养男神：神医', coverUrl: 'https://mhfm9cnc.cdndm5.com/62/61838/20210118154401_320x246.jpg', subtitle: '她是华夏圣手君九，医毒双绝。一...' },
      { id: 'dinvzhuhou', title: '嫡女诸侯', coverUrl: 'https://mhfm7cnc.cdndm5.com/79/78935/20220625165114_320x246_30.jpg', subtitle: '前世沦为贱奴卖身青楼受尽屈辱...'},
      { id: 'mamikuaipao', title: '妈咪快跑：爹地追来了', coverUrl: 'https://mhfm9cnc.cdndm5.com/54/53165/20190902152926_320x246.jpg', subtitle: '阴差阳错的欢爱，她被推向了一个...'},
    ]
  },
  {
    title: '万人追更', moreHref: '#', type: 'vertical-carousel', mangas: [
      { id: 'boqing', title: '薄情总裁的专属小奶包', coverUrl: 'https://mhfm2cnc.cdndm5.com/90/89115/20250315151928_180x240_24.jpg', latestChapter: '最新 第64回'},
      { id: 'huoyanwenzhang-engage', title: '火焰纹章Engage', coverUrl: 'https://mhfm3cnc.cdndm5.com/92/91678/20250814143509_180x240_23.jpg', latestChapter: '最新 第14话' },
      { id: 'kapian', title: '卡片战斗先导者', coverUrl: 'https://mhfm3cnc.cdndm5.com/90/89620/20250326172404_180x240_22.jpg', latestChapter: '最新 第10话' },
      { id: 'dc', title: 'DC漫画呈现', coverUrl: 'https://mhfm8cnc.cdndm5.com/92/91985/20250829163816_180x240_26.jpg', latestChapter: '最新 JLA' },
      { id: 'chengwei', title: '成为遥远存在的青梅竹', coverUrl: 'https://mhfm3cnc.cdndm5.com/89/88125/20250111145928_180x240_16.jpg', latestChapter: '最新 第39话' },
    ]
  },
  {
    title: '日漫大佬', moreHref: '#', type: 'vertical-carousel', mangas: [
        { id: 'guimiezhiren', title: '鬼灭之刃', coverUrl: 'https://mhfm7cnc.cdndm5.com/22/21840/20190927092201_180x240_29.jpg', latestChapter: '完结 第23卷' },
        { id: 'huaxunlinran', title: '花薰凛然', coverUrl: 'https://mhfm2cnc.cdndm5.com/74/73225/20211106141801_180x240_16.jpg', latestChapter: '最新 第162话' },
        { id: 'banben-days', title: '坂本 DAYS', coverUrl: 'https://mhfm3cnc.cdndm5.com/65/64648/20201126095917_180x240_25.jpg', latestChapter: '最新 第226话' },
        { id: 'haizeiwang-onepiece', title: '海贼王', coverUrl: 'https://mhfm5cnc.cdndm5.com/1/432/20190719155618_180x240_21.jpeg', latestChapter: '最新 第1157话' },
        { id: 'yiquanchaoren', title: '一拳超人', coverUrl: 'https://mhfm9cnc.cdndm5.com/11/10684/20180919203310_180x240_27.jpg', latestChapter: '最新 第161话' },
    ]
  },
  {
    title: '精品书单', moreHref: '#', type: 'book-carousel', books: [
        { id: 'book1', title: '史上最强の人', subtitle: '不同世界的最强王者们，相遇会发生什么呢？想想就觉得很有趣啊【笑】', covers: ['https://mhfm5cnc.cdndm5.com/34/33991/20230623092826_180x240_24.jpg', 'https://mhfm3cnc.cdndm5.com/37/36747/20180727114648_180x240.jpg', 'https://mhfm2cnc.cdndm5.com/46/45149/20200114101746_180x240.jpg'] },
        { id: 'book2', title: '童年时光机', subtitle: '童年的你们，小小的身体有全世界的梦想，那些简单的时光充满绚丽的色彩...', covers: ['https://mhfm8cnc.cdndm5.com/43/42269/20180523142454_180x240.jpg', 'https://mhfm8cnc.cdndm5.com/43/42148/20180516161857_180x240.jpg', 'https://mhfm4cnc.cdndm5.com/43/42143/20180516154839_180x240.jpg'] },
    ]
  },
  {
      title: '排行榜', type: 'ranking-tabs',
      ranks: {
        '人气': [
          { id: 'rank1', title: '花薰凛然', coverUrl: 'https://mhfm4cnc.cdndm5.com/74/73225/20211106141825_320x246_28.jpg', subtitle: '在某个地方，有两个相邻的高中。...' },
          { id: 'rank2', title: '坂本 DAYS', coverUrl: 'https://mhfm7cnc.cdndm5.com/65/64648/20201126095953_320x246_48.jpg', subtitle: '看似平平无奇的商店老板，实则是...' },
          { id: 'rank3', title: '最弱的我用“穿墙bug', coverUrl: 'https://mhfm7cnc.cdndm5.com/85/84263/20230627201802_320x246_40.jpg', subtitle: '入手稀有物品!!状态爆升!!用“回...' },
          { id: 'rank4', title: '帝乃三姐妹原来很好搞', coverUrl: 'https://mhfm2cnc.cdndm5.com/78/77643/20220505213723_320x246_33.jpg', subtitle: '天才与凡人生活在同一个屋檐下，...' },
          { id: 'rank5', title: '蓝箱', coverUrl: 'https://mhfm9cnc.cdndm5.com/69/68059/20210410154932_320x246_30.jpg', subtitle: '女子篮球部的三年生与男子羽毛球...' },
        ],
        '新番': [
          { id: 'rank-new-1', title: '在立饮居酒屋邂逅冷淡', coverUrl: 'https://mhfm3cnc.cdndm5.com/92/91905/20250826155741_320x246_29.jpg', subtitle: '三十岁左右的上班族·砺波诚也，...' },
          { id: 'rank-new-2', title: '彻夜之歌 乐园篇', coverUrl: 'https://mhfm5cnc.cdndm5.com/92/91017/20250702115212_320x246_33.jpg', subtitle: '☆ 这是夜守光与七草荠最终再...' },
          { id: 'rank-new-3', title: '青梅梅竹竹马', coverUrl: 'https://mhfm3cnc.cdndm5.com/92/91023/20250702231000_320x246_35.jpg', subtitle: '《久保同学不放过我》的作者雪森...' },
          { id: 'rank-new-4', title: '带着面具的九尾狐娘', coverUrl: 'https://mhfm6cnc.cdndm5.com/92/91830/20250821152850_320x246_23.jpg', subtitle: '要来跟吾结婚吗？' },
          { id: 'rank-new-5', title: '最后的精灵', coverUrl: 'https://mhfm1cnc.cdndm5.com/92/91397/20250728164441_320x246_33.jpg', subtitle: '经历了漫长的战争洗礼後，世界迎...' },
        ],
        '收藏': [
          { id: 'rank-fav-1', title: '花薰凛然', coverUrl: 'https://mhfm4cnc.cdndm5.com/74/73225/20211106141825_320x246_28.jpg', subtitle: '在某个地方，有两个相邻的高中。...' },
          { id: 'rank-fav-2', title: '最弱的我用“穿墙bug', coverUrl: 'https://mhfm7cnc.cdndm5.com/85/84263/20230627201802_320x246_40.jpg', subtitle: '入手稀有物品!!状态爆升!!用“回...' },
          { id: 'rank-fav-3', title: '坂本 DAYS', coverUrl: 'https://mhfm7cnc.cdndm5.com/65/64648/20201126095953_320x246_48.jpg', subtitle: '看似平平无奇的商店老板，实则是...' },
          { id: 'rank-fav-4', title: '边境的老骑士', coverUrl: 'https://mhfm7cnc.cdndm5.com/43/42033/20221007181351_320x246_40.jpg', subtitle: '老骑士的冒险之旅！' },
          { id: 'rank-fav-5', title: '成为冒险家吧！', coverUrl: 'https://mhfm5cnc.cdndm5.com/50/49283/20190411093350_320x246_35.jpg', subtitle: '～用技能面板攻略地下城～' },
        ],
        '吐槽': [
           { id: 'rank-com-1', title: '花薰凛然', coverUrl: 'https://mhfm4cnc.cdndm5.com/74/73225/20211106141825_320x246_28.jpg', subtitle: '在某个地方，有两个相邻的高中。...' },
           { id: 'rank-com-2', title: '最弱的我用“穿墙bug', coverUrl: 'https://mhfm7cnc.cdndm5.com/85/84263/20230627201802_320x246_40.jpg', subtitle: '入手稀有物品!!状态爆升!!用“回...' },
           { id: 'rank-com-3', title: '坂本 DAYS', coverUrl: 'https://mhfm7cnc.cdndm5.com/65/64648/20201126095953_320x246_48.jpg', subtitle: '看似平平无奇的商店老板，实则是...' },
           { id: 'rank-com-4', title: '魔男伊奇', coverUrl: 'https://mhfm7cnc.cdndm5.com/87/86498/20241028143507_320x246_44.jpg', subtitle: '遍及全世界向魔法发起挑战的猎人...' },
           { id: 'rank-com-5', title: '在立饮居酒屋邂逅冷淡', coverUrl: 'https://mhfm3cnc.cdndm5.com/92/91905/20250826155741_320x246_29.jpg', subtitle: '三十岁左右的上班族·砺波诚也，...' },
        ],
      }
  }
];