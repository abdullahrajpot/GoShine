const sendEmail = async (buyyerName, date, time, sellerEmail, serviceTitle) => {
  await fetch(
    "https://send-message-to-email.vercel.app//api/v1/email/send-email",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        authEmail: "hamzazahid551@gmail.com",
        authPassword: "ttbq yclm frhb jdzb",
        receiverEmail: `${sellerEmail}`,
        // receiverEmail: "zahidhamza001@gmail.com",
        subject: "𝓖𝓸 𝓢𝓱𝓲𝓷𝓮 - Service Booking Remainder",
        message: `<h3>${buyyerName} booked your service ${serviceTitle}.</h3><br><h2>Booking Date: ${date} Time: ${time}. </h2><br> See more details in 𝓖𝓸 𝓢𝓱𝓲𝓷𝓮 App`,
      }),
    }
  );
};

export { sendEmail };
