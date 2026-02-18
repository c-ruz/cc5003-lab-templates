import { Request, Response, NextFunction } from 'express';
import PostModel from '../models/posts';

export const createThread = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { content, author } = req.body;

    const post = new PostModel({
      content,
      author,
      thread: null,
    });

    const savedPost = await post.save();
    res.status(201).json(savedPost);
  } catch (error) {
    next(error);
  }
};

export const getThreads = async (req: Request, res: Response) => {
  const threads = await PostModel.find({ thread: null });
  res.json(threads);
};

export const getThreadById = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const thread = PostModel.findById(id);
  const posts = PostModel.find({ thread: id });
  
  Promise.all([thread, posts])
    .then(([thread, posts]) => {
      if (thread) {
        if (thread.thread !== null) {
          return res.status(400).json({ error: "Not a thread" });
        }
        res.json({ thread: thread, comments: posts });
      } else {
        res.status(404).end();
      }
    })
    .catch((error) => next(error));
};

