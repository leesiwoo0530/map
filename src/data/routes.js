import step1 from '../assets/1.jpg';
import step2 from '../assets/2.jpg';
import step3 from '../assets/3.jpg';
import step4 from '../assets/4.jpg';
import step5 from '../assets/5.jpg';
import step6 from '../assets/6.jpg';
import step7 from '../assets/7.jpg';

export const ROUTE_STEPS = [
  {
    id: 1,
    title: 'STEP 1',
    image: step1,
    label: '본관 1층 GATE1 출발',
    text: '본관 1층 GATE1에서 출발합니다.',
  },
  {
    id: 2,
    title: 'STEP 2',
    image: step2,
    label: '본관-별관 연결 통로',
    text: '본관 연결 통로를 따라 이동합니다.',
  },
  {
    id: 3,
    title: 'STEP 3',
    image: step3,
    label: '별관 1층 진입',
    text: '별관 1층으로 진입합니다.',
  },
  {
    id: 4,
    title: 'STEP 4',
    image: step4,
    label: '별관 내부 이동',
    text: '별관 내부 통로를 따라 이동합니다.',
  },
  {
    id: 5,
    title: 'STEP 5',
    image: step5,
    label: '엘리베이터 도착',
    text: '엘리베이터를 이용해 2층으로 이동합니다.',
  },
  {
    id: 6,
    title: 'STEP 6',
    image: step6,
    label: '별관 2층 진입',
    text: '별관 2층으로 진입합니다.',
  },
  {
    id: 7,
    title: 'STEP 7',
    image: step7,
    label: '산부인과 도착',
    text: '산부인과에 도착했습니다.',
  },
];

export const POI_OPTIONS = [
  { id: 'gate1', label: 'GATE1' },
  { id: 'gate2', label: 'GATE2' },
  { id: 'emergency', label: '응급실' },
  { id: 'billing', label: '원무과' },
  { id: 'obgyn', label: '산부인과' },
  { id: 'pediatrics', label: '소아청소년과' },
  { id: 'lab', label: '검사실' },
];
