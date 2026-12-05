import styled from "styled-components";
import { COLORS } from "./Colors";


/* =========================
   HEADINGS
========================= */

// Large introductory heading
export const HeroTitle = styled.h1`
    font-size: 52px;
    font-weight: 700;
    line-height: 1.1;
`;

// Main page heading
export const PageTitle = styled.h1`
    font-size: 36px;
    font-weight: 700;
    line-height: 1.2;
`;

// Headings of individual sections
export const SectionTitle = styled.h2`
    font-size: 32px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 40px;
`;

// Card, article and feature headings
export const ContentTitle = styled.h3`
    font-size: 1rem;
    font-weight: 600;
`;


/* =========================
   CONTENT
========================= */

// Small introductory labels above headings
export const Eyebrow = styled.div`
    font-size: 12px;
    font-weight: 700;
    color: ${COLORS.elementPrimary};
    text-transform: uppercase;
    margin-bottom: 16px;
`;

// Prominent introductory paragraphs
export const LeadText = styled.p`
    font-size: 20px;
    font-weight: 400;
    line-height: 1.5;
`;

// Standard paragraph text
export const BodyText = styled.p`
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
`;

// Supporting descriptions and secondary text
export const SecondaryText = styled.p`
    font-size: 14px;
    font-weight: 400;
    line-height: 1.5;
`;

// Dates, metadata and annotations
export const Caption = styled.span`
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
`;


/* =========================
   INTERACTIVE ELEMENTS
========================= */

// Navigation and menu text
export const NavText = styled.span`
    font-size: 14px;
    font-weight: 500;
    line-height: 1.4;
`;

// Text displayed inside buttons
export const ButtonText = styled.span`
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
`;

// Standalone text links
export const LinkText = styled.a`
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
`;


/* =========================
   FORMS
========================= */

// Form labels and field names
export const LabelText = styled.label`
    font-size: 14px;
    font-weight: 500;
    line-height: 1.4;
`;

// Text within form fields
export const InputText = styled.input`
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
`;


/* =========================
   SPECIAL PURPOSE
========================= */

// Statistics, metrics and numerical highlights
export const StatValue = styled.span`
    font-size: 34px;
    font-weight: 700;
    line-height: 1.1;
`;

// Testimonials and quotations
export const QuoteText = styled.blockquote`
    font-size: 18px;
    font-weight: 400;
    font-style: italic;
    line-height: 1.6;
`;

// Copyright notices and legal information
export const LegalText = styled.p`
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
`;