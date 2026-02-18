import { Router } from 'express'
import mongoose from 'mongoose'
import PostModel from '../models/posts'
import { withOptionalUser, withUser } from '../utils/middleware'
import User from '../models/user'

const router = Router()

router.get('/', (request, response) => {
  PostModel.find({ thread: null }).then((posts) => {
    response.json(posts)
  })
})

router.get('/:id', (request, response, next) => {
  const id = request.params.id
  const thread = PostModel.findById(id)
  const posts = PostModel.find({ thread: id })
  Promise.all([thread, posts])
    .then(([thread, posts]) => {
      if (thread) {
        if (thread.thread !== null) {
          return response.status(400).json({ error: 'Not a thread' })
        }

        response.json({ thread: thread, comments: posts })
      }
      else {
        response.status(404).end()
      }
    })
    .catch(error => next(error))
})

router.post('/', withOptionalUser, async (request, response, next) => {
  const body = request.body

  let post = new PostModel({
    content: body.content,
    author: body.author,
    thread: null,
  })

  if (request.userId) {
    const user = await User.findById(request.userId)

    if (user) {
      post = new PostModel({
        content: body.content,
        author: user.username,
        thread: null,
      })
    }
  }

  post.save()
    .then((savedPost) => {
      response.status(201).json(savedPost)
    })
    .catch(error => next(error))
})

router.post('/:id', withOptionalUser, async (request, response, next) => {
  const body = request.body
  const threadId = request.params.id

  let post = new PostModel({
    content: body.content,
    author: body.author,
    thread: threadId,
    parent: body.parent,
  })

  if (request.userId) {
    const user = await User.findById(request.userId)

    if (user) {
      post = new PostModel({
        content: body.content,
        author: user.username,
        thread: threadId,
        parent: body.parent,
      })
    }
  }

  post.save()
    .then((savedPost) => {
      response.status(201).json(savedPost)
    })
    .catch(error => next(error))
})

router.put('/:id', withUser, async (request, response, next) => {
  try {
    const { action } = request.body
    const id = request.params.id

    if (!action || (action !== 'like' && action !== 'dislike')) {
      return response.status(400).json({ error: 'Invalid action' })
    }

    const post = await PostModel.findById(id)
    if (!post) {
      return response.status(404).json({ error: 'Post not found' })
    }

    const userId = request.userId
    const userObjectId = new mongoose.Types.ObjectId(userId)

    if (action === 'like') {
      post.dislikes = post.dislikes.filter(id => !id.equals(userObjectId))
      const likeIndex = post.likes.findIndex(id => id.equals(userObjectId))
      if (likeIndex !== -1) {
        post.likes.splice(likeIndex, 1)
      }
      else {
        post.likes.push(userObjectId)
      }
    }
    else {
      post.likes = post.likes.filter(id => !id.equals(userObjectId))
      const dislikeIndex = post.dislikes.findIndex(id => id.equals(userObjectId))
      if (dislikeIndex !== -1) {
        post.dislikes.splice(dislikeIndex, 1)
      }
      else {
        post.dislikes.push(userObjectId)
      }
    }

    const updatedPost = await post.save()
    response.json(updatedPost)
  }
  catch (error) {
    next(error)
  }
})

export default router
