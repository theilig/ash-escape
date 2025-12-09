export type LanguageKey = 'spanish' | 'mandarin' | 'french' | 'hindi' | 'vietnamese' | 'english' | 'korean'

export const languageLabels: Record<LanguageKey, string> = {
  spanish: 'Spanish',
  mandarin: 'Mandarin',
  french: 'French',
  hindi: 'Hindi',
  vietnamese: 'Vietnamese',
  english: 'English',
  korean: 'Korean',
}

export type FibWord = {
  value: number
  language: LanguageKey
  syllables: string[]
}

export const fibWords: FibWord[] = [
  { value: 0, language: 'spanish', syllables: ['ce', 'ro'] },
  { value: 1, language: 'mandarin', syllables: ['一'] },
  { value: 1, language: 'french', syllables: ['un'] },
  { value: 2, language: 'hindi', syllables: ['दो'] },
  { value: 3, language: 'vietnamese', syllables: ['ba'] },
  { value: 5, language: 'english', syllables: ['five'] },
  { value: 8, language: 'korean', syllables: ['팔'] },
  { value: 13, language: 'spanish', syllables: ['tre', 'ce'] },
  { value: 21, language: 'mandarin', syllables: ['二', '十', '一'] },
  { value: 34, language: 'french', syllables: ['trente', 'quatre'] },
  { value: 55, language: 'hindi', syllables: ['प', 'च', 'प', 'न'] },
  { value: 89, language: 'vietnamese', syllables: ['tám', 'mươi', 'chín'] },
  { value: 144, language: 'english', syllables: ['one', 'hun', 'dred', 'for', 'ty', 'four'] },
  { value: 233, language: 'korean', syllables: ['이', '백', '삼', '십', '삼'] },
  { value: 377, language: 'spanish', syllables: ['tres', 'cien', 'tos', 'se', 'ten', 'ta', 'y', 'sie', 'te'] },
  { value: 610, language: 'mandarin', syllables: ['六', '百', '十'] },
  { value: 987, language: 'french', syllables: ['neuf', 'cent', 'quatre', 'vingt', 'sept'] },
]

