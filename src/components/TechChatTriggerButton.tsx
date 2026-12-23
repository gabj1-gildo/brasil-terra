'use client';

import {
  OPEN_TECH_CHAT_EVENT,
  OpenTechChatEventDetail
} from '@/components/TechAssistantChat';
import { CanonicalMaterialEntity } from '@/lib/technicalChat/types';
import s from '@/styles/site.module.css';

export function TechChatTriggerButton({
  materialSlug,
  materialName,
  label,
  variant = 'outline',
  fullWidth = true
}: {
  materialSlug?: Exclude<CanonicalMaterialEntity, 'rocha-matriz'>;
  materialName?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'ghostLight';
  fullWidth?: boolean;
}) {
  const handleClick = () => {
    const detail: OpenTechChatEventDetail = materialSlug ? { material: materialSlug } : {};
    window.dispatchEvent(new CustomEvent(OPEN_TECH_CHAT_EVENT, { detail }));
  };

  const buttonText =
    label ??
    (materialName
      ? `Tirar dúvida no Chat Técnico (${materialName})`
      : 'Abrir Chat Técnico (4 Estudos)');

  const variantClass =
    variant === 'primary'
      ? s.btnPrimary
      : variant === 'ghostLight'
      ? s.btnGhostLight
      : s.btnOutline;

  return (
    <button
      type="button"
      className={`${s.btn} ${variantClass} ${fullWidth ? s.productTechBtn : ''}`}
      onClick={handleClick}
    >
      {buttonText}
    </button>
  );
}
