import { Message } from '@shared/types';
import { Box, Paper, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const MessagePaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  backgroundColor: theme.palette.background.paper,
  borderLeft: `4px solid ${theme.palette.primary.main}`,
}));

const AuthorText = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  color: theme.palette.primary.main,
  marginBottom: theme.spacing(0.5),
}));

const TimeText = styled(Typography)(({ theme }) => ({
  fontSize: '0.75rem',
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.5),
}));

interface MessageItemProps {
  message: Message;
}

export const MessageItem = ({ message }: MessageItemProps) => {
  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <MessagePaper elevation={1}>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box flex={1}>
          <AuthorText variant="subtitle2">{message.author}</AuthorText>
          <Typography variant="body2" style={{ wordBreak: 'break-word' }}>
            {message.text}
          </Typography>
          {message.image && (
            <Box mt={1}>
              <img src={message.image} alt="attachment" style={{ maxWidth: '100%', borderRadius: 8 }} />
            </Box>
          )}
        </Box>
      </Box>
      <TimeText variant="caption">{formattedTime}</TimeText>
    </MessagePaper>
  );
};
