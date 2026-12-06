// Thứ tiếng đang học trong khu người lớn (Séc / Anh / Đức) – App đặt, các màn hình người lớn đọc
import { createContext, useContext } from 'react'
import { COURSES, type Course } from '../content/adult'

export const CourseCtx = createContext<Course>(COURSES.cs)
export const useCourse = () => useContext(CourseCtx)
