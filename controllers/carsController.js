import Car from "../models/Car.js"
import { deleteFileFromDir } from "../utils/utils.js"

class CarsController {
  static getAll(req, res) {
    try {
      const cars = Car.loadList()
      res.render('cars/carsList', {
        title: 'Cars Rent',
        cars
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Data loading error ',
        error,
      })
    }
  }

  static getById(req, res) {
    try {
      const car = Car.loadById(req.params.id)

      res.render('cars/carDetail', {
        title: car.model,
        car
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error loading car information',
        error
      })
    }
  }

  static getForm(req, res) {
    try {
      const car = req.params.id ? Car.loadById(req.params.id) : {}
      res.render('cars/carForm', {
        title: 'Car Form',
        car,
        errors: []
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error loading car information',
        error
      })
    }
  }

  static create(req, res) {
    try {
      const data = req.validatedData
      if (req.file) data.photo = req.file.filename

      Car.create(data)
      res.redirect('/cars')
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error while saving the product ',
        error,
      })
    }
  }

  static update(req, res) {
    try {
      const car = Car.loadById(req.params.id)
      if (car.photo) deleteFileFromDir('uploads', car.photo)
      const data = req.validatedData
      if (req.file) data.photo = req.file.filename
      Car.update(req.params.id, data)
      res.redirect('/cars')

    } catch (error) {
      res.status(500).render('error', {
        message: 'Error while saving the product ',
        error,
      })
    }
  }

  static deleteById(req, res) {
    try {
      const car = Car.loadById(req.body.id)
      if (car.photo) deleteFileFromDir('uploads', car.photo)
      Car.deleteById(req.body.id)
      res.status(204).end()
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error while deleting car ',
        error,
      })
    }
  }
}

export default CarsController