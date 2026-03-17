const { z } = require("zod");

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });
    if (!result.success) {
      return res.status(400).json({ message: "Invalid request", errors: result.error.flatten() });
    }
    req.validated = result.data;
    return next();
  };
}

const schemas = {
  login: z.object({
    body: z.object({
      email: z.string().email().max(200),
      password: z.string().min(6).max(200)
    })
  }),
  profileUpdate: z.object({
    body: z.object({
      name: z.string().max(120).optional(),
      title: z.string().max(120).optional(),
      bio: z.string().max(2000).optional(),
      location: z.string().max(120).optional(),
      avatarUrl: z.string().url().max(500).optional(),
      socials: z.object({
        instagram: z.string().max(300).optional(),
        youtube: z.string().max(300).optional(),
        behance: z.string().max(300).optional(),
        website: z.string().max(300).optional()
      }).partial().optional()
    }).strict()
  }),
  workUpdate: z.object({
    params: z.object({ id: z.string().min(1) }),
    body: z.object({
      title: z.string().max(200).optional(),
      description: z.string().max(3000).optional(),
      tags: z.string().max(1000).optional(),
      type: z.enum(["video", "image"]).optional()
    }).partial().optional()
  }),
  workCreate: z.object({
    body: z.object({
      title: z.string().max(200),
      description: z.string().max(3000).optional(),
      tags: z.string().max(1000).optional(),
      type: z.enum(["video", "image"]).optional()
    })
  }),
  contact: z.object({
    body: z.object({
      name: z.string().max(120),
      email: z.string().email().max(200),
      subject: z.string().max(200).optional(),
      message: z.string().max(3000)
    })
  })
};

module.exports = { validate, schemas };
