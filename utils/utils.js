import fs from 'fs'
import path from 'path'
import { __dirname } from '../settings.js'

export function deleteFileFromDir(containsDirname, filename) {
  const filePath = path.join(__dirname, containsDirname, filename)
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
}
