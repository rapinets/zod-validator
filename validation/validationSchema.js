import * as z from 'zod'

export const ValidationSchema = z.object({
  model: z.string().nonempty({ message: 'The model cannot be empty!' }).min(2, { message: 'The length of the model name must be greater than or equal to 2!' }),
  type: z.string().nonempty({ message: 'The car type cannot be empty!' }).min(2, { message: 'The car type must be greater than or equal to 2!' }),
  gasoline: z.number({ message: 'The fuel tank size field must be a number!' }).positive().gt(10, { message: 'The fuel tank size field cannot be less than 0!' }),
  steering: z.string().nonempty({ message: 'The car`s transmission type cannot be empty!' }).min(3, { message: 'Car transmission type must be equal to or greater than 3 characters!' }),
  capacity: z.number().positive({ message: 'The number of passengers must be a negative number!' }).gt(1, { message: 'The number of passengers must be a number greater than or equal to 1!' }),
  price: z.number({ message: 'The price per day must be a number!' }).nonnegative().gt(0, { message: 'The price per day must be a number after 0!' }),
  description: z.string().nonempty({ message: 'Description cannot be empty!' })
})