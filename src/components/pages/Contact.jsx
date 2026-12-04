import React, { useRef } from "react";
import styled from "styled-components";
import { FaWhatsapp } from "react-icons/fa";

const Container = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  z-index: 1;
  align-items: center;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1350px;
  padding: 0px 16px 80px 16px;
  gap: 12px;
`;

const Title = styled.h2`
  font-size: 52px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.p`
  font-size: 18px;
  text-align: center;
  max-width: 600px;
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 16px;
  }
`;

const ContactForm = styled.form`
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  padding: 32px;
  border-radius: 12px;
  box-shadow: rgba(23, 92, 230, 0.1) 0px 4px 24px;
  margin-top: 28px;
  gap: 12px;
`;

const ContactTitle = styled.div`
  font-size: 28px;
  margin-bottom: 6px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ContactInputMessage = styled.textarea`
  flex: 1;
  background-color: transparent;
  border: 1px solid #ccc;
  outline: none;
  font-size: 16px;
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border-color: #854ce6;
  }
`;

const ContactButton = styled.input`
  width: 100%;
  text-decoration: none;
  text-align: center;
  background: linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
  padding: 13px 16px;
  margin-top: 2px;
  border-radius: 12px;
  border: none;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
`;

const Contact = () => {
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const number = "5569993758880";
    const message = messageRef.current.value.trim();
    if (!message) return;
    const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Container id="contact" className="contact-section" aria-label="Contato">
      <Wrapper>
        <Title className="contact-title-text" style={{ marginTop: "100px" }}>
          Contato
        </Title>
        <Desc className="contact-desc-text">
          Sinta-se à vontade para entrar em contato comigo para qualquer dúvida, projeto ou oportunidade.
        </Desc>
        <ContactForm className="contact-form-card" onSubmit={handleSubmit}>
          <ContactTitle className="contact-title-text">
            Fale comigo <FaWhatsapp style={{ color: "#25D366" }} />
          </ContactTitle>
          <ContactInputMessage
            className="contact-input-text"
            placeholder="Escreva sua mensagem..."
            name="message"
            rows={4}
            maxLength={1000}
            ref={messageRef}
            required
          />
          <ContactButton type="submit" value="Enviar no WhatsApp" />
        </ContactForm>
      </Wrapper>
    </Container>
  );
};

export default Contact;
