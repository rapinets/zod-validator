export function validationMiddleware(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      return res.render('cars/carForm', {
        title: 'Car Form',
        car: req.body,
        errors: result.error.issues.map((err) => err.message),
      })
    }

    req.validatedData = result.data

    next()
  }
}
