const resend = require("../services/resend");

exports.sendEmail = async (req, res) => {
  try {
    const { subject, html } = req.body;

    // Validate required fields
    if (!subject || !html) {
      return res.status(400).json({ 
        error: "Missing required fields: subject and html are required" 
      });
    }


    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "rajdeeptodkar@gmail.com",
      subject,
      html,
    });

    if (error) {
      console.log('Resend error:', error);
      return res.status(400).json({ error });
    }

    console.log('Email sent successfully:', data);
    res.status(200).json({ success: true, data });
  } catch (err) {
    console.log("Internal server error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
