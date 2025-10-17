from fastapi import APIRouter
from pydantic import BaseModel
import os
import resend

router = APIRouter()

class EmailRequest(BaseModel):
    name: str
    email: str
    message: str

class EmailResponse(BaseModel):
    success: bool
    message: str

@router.post("/send-email")
def send_email(body: EmailRequest) -> EmailResponse:
    try:
        # Set up Resend API key
        resend.api_key = os.environ.get("RESEND_API_KEY")

        # Format the email content
        html_content = f"""
        <h2>New message from website contact form</h2>
        <p><strong>Name:</strong> {body.name}</p>
        <p><strong>Email:</strong> {body.email}</p>
        <p><strong>Message:</strong></p>
        <p>{body.message}</p>
        """

        # Send the email using Resend
        response = resend.Emails.send({
            "from": "JUMP AI <onboarding@resend.dev>",
            "to": "jero@jumptechnologies.ai",
            "subject": f"New Contact Form Message from {body.name}",
            "html": html_content,
            "reply_to": body.email
        })

        return EmailResponse(success=True, message="Email sent successfully")
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        return EmailResponse(success=False, message="Failed to send email")
