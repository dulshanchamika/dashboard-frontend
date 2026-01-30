import { Value } from "@radix-ui/react-select"

export const DEPARTMENTS = [
    'CS',
    'Math',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'History'
]

export const DEPARTMENT_OPTIONS = DEPARTMENTS.map((dept) => ({
    Value: dept,
    label: dept
}))