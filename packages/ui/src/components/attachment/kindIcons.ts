import {
  FiArchive,
  FiFile,
  FiFileText,
  FiFilm,
  FiImage,
  FiMusic,
} from 'react-icons/fi'
import type { FileKind } from './utils'

export const KIND_ICONS: Record<FileKind, React.ComponentType> = {
  image: FiImage,
  video: FiFilm,
  audio: FiMusic,
  pdf: FiFileText,
  archive: FiArchive,
  document: FiFileText,
  file: FiFile,
}
