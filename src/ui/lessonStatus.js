import { checkLesson } from '../core/readiness.js';

/** 'done' | 'ready' | 'current' | 'started' | 'new' */
export function lessonStatus(lesson, lessonState, snap) {
  if (lessonState.done?.includes(lesson.id)) return 'done';
  if (!lessonState.started?.includes(lesson.id)) return 'new';
  if (checkLesson(lesson, snap).ready) return 'ready';
  return lessonState.current === lesson.id ? 'current' : 'started';
}

export const STATUS_LABEL = { done: 'Done', ready: 'Ready to move on', current: 'Current', started: 'In progress', new: 'Not started' };
