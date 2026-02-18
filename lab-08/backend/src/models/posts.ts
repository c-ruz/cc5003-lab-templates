import dotenv from 'dotenv'
dotenv.config()

import mongoose, { Schema } from 'mongoose'

export interface Post {
  id: string
  content: string
  author?: string
  thread?: mongoose.Types.ObjectId
  parent?: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
  likes: mongoose.Types.ObjectId[]
  dislikes: mongoose.Types.ObjectId[]
  user?: mongoose.Types.ObjectId
}

const BANNED = ['Huevito Rey', 'Matías Toro', 'Memes es mal ramo']
function isNotBanned(v: string) {
  return !BANNED.includes(v.toLowerCase())
}

const postSchema = new mongoose.Schema<Post>({
  content: { type: String, required: true, minlength: 1, maxlength: 300 },
  author: { type: String, validate: {
    validator: function (v: string) {
      return isNotBanned(v)
    },
    message: props => `${props.value} is not allowed as a username!`,
  } },
  thread: { type: Schema.Types.ObjectId, ref: 'Post', default: null },
  parent: { type: Schema.Types.ObjectId, ref: 'Post', default: null },
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  dislikes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
})

const PostModel = mongoose.model<Post>('Post', postSchema)

postSchema.set('toJSON', {
  transform: (
    _,
    returnedObject: { id?: string, _id?: mongoose.Types.ObjectId, __v?: number },
  ) => {
    returnedObject.id = returnedObject._id?.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

export default PostModel
