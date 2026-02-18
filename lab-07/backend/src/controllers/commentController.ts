import { Request, Response, NextFunction } from 'express';
import PostModel from '../models/posts';

export const createComment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { content, author, parent } = req.body;
    const threadId = req.params.id;

    const post = new PostModel({
      content,
      author,
      thread: threadId,
      parent: parent || null,
    });

    const savedPost = await post.save();
    res.status(201).json(savedPost);
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req: Request, res: Response, next: NextFunction) => {
  const body = req.body;
  const id = req.params.id;

  PostModel.findByIdAndUpdate(id, body, { new: true })
    .then((updatedPost) => {
      if (updatedPost) {
        res.json(updatedPost);
      } else {
        res.status(404).end();
      }
    })
    .catch((error) => next(error));
};

