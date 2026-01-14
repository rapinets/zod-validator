import dataFileManager from '../services/DataFileManager.js'

class Car {
  static loadList() {
    return dataFileManager.loadData()
  }

  static loadById(id) {
    return dataFileManager.getItemById(id)
  }

  static create(data) {
    dataFileManager.addItem({
      id: new Date().getTime(), ...data
    })
  }

  static update(id, data) {
    dataFileManager.updateItemById(id, data)
  }

  static deleteById(id) {
    dataFileManager.deleteItemById(id)
  }
}

export default Car