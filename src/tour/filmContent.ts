import signalImage from '../assets/signal-garden.webp';
import formImage from '../assets/liquid-form.webp';
import contractFilm from '../assets/films/contract-transformation.mp4';
import contractPoster from '../assets/films/contract-transformation.webp';
import contractPreview from '../assets/films/contract-preview.mp4';
import { portfolioSlices } from './portfolioSlices';

export interface FilmEpisode {
  label: string;
  src: string;
}

export interface ExhibitionWork {
  id: string;
  title: string;
  summary: string;
  provenance: 'design-sample' | 'real';
  image: { src: string; width: number; height: number; alt: string };
  video?: { kind: 'file' | 'external'; src: string; mime?: string; episodes?: readonly FilmEpisode[] };
  responsibilities?: string[];
}
export const sampleLabel = '网页设计样片 / 非个人实际项目';
export function workLabel(work: ExhibitionWork) { return work.provenance === 'design-sample' ? sampleLabel : '个人作品'; }

export interface FilmSliceItem {
  work: ExhibitionWork;
  framedViews?: boolean;
  originalSrc?: string;
  previewSrc?: string;
  durationSeconds?: number;
}

/** These original design samples are labelled separately from the portfolio. */
export const filmWorks: readonly ExhibitionWork[] = [
  {
    id: 'signal-garden', title: '异星来信', summary: '关于遗迹、信号与生命的视觉设想。', provenance: 'design-sample',
    image: { src: signalImage, width: 1672, height: 941, alt: '粉色天空与浅水花园中，巨型石环包围悬浮镜面球体，远处有微小人物' },
  },
  {
    id: 'liquid-form', title: '流动标本', summary: '在金属与玻璃之间，观察悬浮的形态。', provenance: 'design-sample',
    image: { src: formImage, width: 1122, height: 1402, alt: '淡紫背景上，半透明玻璃与金属组成悬浮环结，下方为浅绿基座' },
  },
];

export const filmSliceWorks: readonly [FilmSliceItem, ...FilmSliceItem[]] = [
  ...portfolioSlices,
  { work: filmWorks[0]!, framedViews: true },
];

// Preserve the supplied episode numbers, including gaps and unnumbered extras.
function series(id: string, title: string, width: number, height: number, alt: string,
  entries: readonly [number, ...(number | 'mv' | 'transcode')[]]): FilmSliceItem {
  const base = `./series/${id}/`;
  const episodes = entries.map(entry => ({
    label: typeof entry === 'number' ? `第 ${entry} 集` : entry === 'mv' ? 'MV' : '未编号片段',
    src: `${base}${entry}.mp4`,
  }));
  return {
    work: {
      id, title, summary: '', provenance: 'real',
      image: { src: base + 'poster.webp', width, height, alt },
      video: { kind: 'file', src: episodes[0]!.src, mime: 'video/mp4', episodes },
    },
    previewSrc: base + 'preview.mp4',
  };
}

export const videoWorks: readonly FilmSliceItem[] = [{
  work: {
    id: 'contract-transformation', title: '契约变身', summary: '', provenance: 'real',
    image: { src: contractPoster, width: 480, height: 854, alt: '风雪中的银龙展开双翼，崖上的人物仰望发光的契约法阵' },
    video: { kind: 'file', src: contractFilm, mime: 'video/mp4' },
  },
  previewSrc: contractPreview,
  durationSeconds: 58,
},
  series('bl', 'BL 剧集', 720, 1280, '吊灯下，红发和蓝发的两位主角在舞会上相遇',
    [17, 18, 20, 21, 31, 38, 41, 42, 43, 52, 53, 61, 63, 'mv', 'transcode']),
  series('poseidon', '波塞冬', 1280, 720, '竞技场中，冰蓝色水流环绕着蓝发青年',
    [24, 25, 26, 27, 28, 29, 'transcode']),
];

export const filmAvailability = {
  presentation: 'design-sample',
  realFilm: videoWorks.length ? 'file' : 'not-supplied',
  productionFrames: 'not-supplied',
  portfolioImages: portfolioSlices.length,
  responsibilities: 'not-supplied',
  realProjectIndex: 'not-supplied',
} as const;
