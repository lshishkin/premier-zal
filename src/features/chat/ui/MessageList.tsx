import { useEffect, useRef } from 'react';
import { Message } from '@shared/types';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { MessageItem } from './MessageItem';

const MessagesContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: 'auto',
  padding: theme.spacing(2),
  backgroundColor: '#fafafa',
  borderRadius: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

const EmptyState = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  color: theme.palette.text.secondary,
  paddingTop: theme.spacing(4),
}));

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export const MessageList = ({ messages, isLoading }: MessageListProps) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Автопрокрутка вниз при появлении новых сообщений
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <MessagesContainer>
      {messages.length === 0 && !isLoading ? (
        <EmptyState variant="body2">
          No messages yet. Start the conversation!
        </EmptyState>
      ) : (
        <>
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
          <div ref={endRef} />
        </>
      )}
    </MessagesContainer>
  );
};
