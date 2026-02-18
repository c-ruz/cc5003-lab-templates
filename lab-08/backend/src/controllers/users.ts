import bcrypt from 'bcrypt'
import express from 'express'
import User from '../models/user'

const router = express.Router()

router.post('/', async (request, response) => {
  const { username, name, password, email } = request.body
  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)
  const user = new User({
    username,
    name,
    email,
    passwordHash,
  })
  const savedUser = await user.save()
  response.status(201).json(savedUser)
})

router.get('/', async (request, response) => {
  const users = await User.find({})
  response.json(users)
})

export default router
