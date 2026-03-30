import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2021',
    title: 'NMIT Bengaluru',
    subtitle: 'B.E. Computer Science Engineering',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: '2023',
    title: 'Yulu',
    subtitle: 'Web Development Intern',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: '2025',
    title: 'AsirTech',
    subtitle: 'Software Development Intern',
    position: 'left',
  },
  {
    point: new THREE.Vector3(0, -1, -10),
    year: '2025',
    title: 'Qualitest',
    subtitle: 'Backend Developer (LLM/AI)',
    position: 'left',
  },
  {
    point: new THREE.Vector3(2, 0, -13),
    year: '2026',
    title: 'Connectivity Solutions',
    subtitle: 'AI Full Stack Engineer',
    position: 'right',
  },
  {
    point: new THREE.Vector3(1, 1, -16),
    year: new Date().toLocaleDateString('default', { year: 'numeric' }),
    title: '?',
    subtitle: '???',
    position: 'right',
  }
]