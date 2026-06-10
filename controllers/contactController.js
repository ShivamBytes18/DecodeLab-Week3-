const Contact =
  require("../models/Contact");

const nodemailer =
  require("nodemailer");

const createMessage =
  async (req, res) => {

    try {

      const {
        name,
        email,
        message
      } = req.body;

      if (
        !name ||
        !email ||
        !message
      ) {
        return res.status(400).json({
          success: false,
          message:
            "All fields are required"
        });
      }

      const savedMessage =
        await Contact.create({
          name,
          email,
          message
        });

      const transporter =
        nodemailer.createTransport({
          service: "gmail",
          auth: {
            user:
              process.env.EMAIL,
            pass:
              process.env.APP_PASSWORD
          }
        });

      await transporter.sendMail({
        from:
          process.env.EMAIL,
        to:
          process.env.EMAIL,
        subject:
          "New Portfolio Contact Form Submission",
        html: `
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
        `
      });

      res.status(201).json({
        success: true,
        message:
          "Message stored and email sent",
        data: savedMessage
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Internal Server Error"
      });
    }
};

const getMessages =
  async (req, res) => {

    try {

      const messages =
        await Contact.find()
          .sort({
            createdAt: -1
          });

      res.status(200).json({
        success: true,
        total:
          messages.length,
        data: messages
      });

    } catch (error) {

      res.status(500).json({
        success: false
      });
    }
};
const updateMessage = async (req, res) => {
  try {
    const updatedMessage =
      await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.status(200).json({
      success: true,
      data: updatedMessage
    });

  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
};

const deleteMessage = async (req, res) => {
  try {

    await Contact.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Deleted Successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
};

module.exports = {
  createMessage,
  getMessages,
  updateMessage,
  deleteMessage
};