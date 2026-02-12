import { useState, useRef } from 'react';
import { Box, TextField, IconButton, Popover, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import ImageIcon from '@mui/icons-material/Image';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import { styled } from '@mui/material/styles';

const InputContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  alignItems: 'flex-end',
}));

interface MessageInputProps {
  onSendMessage: (text: string, image?: string | null) => void;
  isLoading: boolean;
}

export const MessageInput = ({ onSendMessage, isLoading }: MessageInputProps) => {
  const [messageText, setMessageText] = useState('');
  const [imageData, setImageData] = useState<string | null>(null);
  const [emojiAnchor, setEmojiAnchor] = useState<HTMLElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const emojis = ['😀','😂','😍','🤩','😎','😅','😉','😊','👍','🎉','🙌','🔥','❤️','😢','🤔'];

  const handleSend = () => {
    if (messageText.trim() || imageData) {
      onSendMessage(messageText, imageData);
      setMessageText('');
      setImageData(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <InputContainer>
      <TextField
        fullWidth
        multiline
        maxRows={4}
        placeholder="Type your message..."
        value={messageText}
        onChange={(e) => setMessageText(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
        variant="outlined"
        size="small"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = () => {
              setImageData(reader.result as string);
            };
            reader.readAsDataURL(file);
          }
        }}
      />

      <IconButton color="primary" onClick={(e) => setEmojiAnchor(e.currentTarget)} size="large">
        <EmojiEmotionsIcon />
      </IconButton>

      <IconButton color="primary" onClick={() => fileInputRef.current?.click()} size="large">
        <ImageIcon />
      </IconButton>

      <IconButton
        color="primary"
        onClick={handleSend}
        disabled={(!messageText.trim() && !imageData) || isLoading}
        size="large"
      >
        <SendIcon />
      </IconButton>

      <Popover
        open={Boolean(emojiAnchor)}
        anchorEl={emojiAnchor}
        onClose={() => setEmojiAnchor(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Box p={1} display="flex" gap={1} flexWrap="wrap" maxWidth={240}>
          {emojis.map((em) => (
            <Button
              key={em}
              onClick={() => {
                setMessageText((s) => s + em);
                setEmojiAnchor(null);
              }}
            >
              {em}
            </Button>
          ))}
        </Box>
      </Popover>

      {imageData && (
        <Box display="flex" alignItems="center" gap={1} ml={1}>
          <img src={imageData} alt="preview" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
          <Button size="small" onClick={() => setImageData(null)}>Remove</Button>
        </Box>
      )}
    </InputContainer>
  );
};
