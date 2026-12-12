import { useState } from 'react';
import { Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import OrderForm from './OrderForm';
export default function QuickOrder() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <>
      <Button
        variant="contained"
        onClick={() => {
          setDone(false);
          setOpen(true);
        }}
      >
        Быстрый заказ
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Быстрый заказ</DialogTitle>
        <DialogContent sx={{ '& form': { pt: 1 } }}>
          {done ? (
            <Alert severity="success">Учебная заявка оформлена.</Alert>
          ) : (
            <OrderForm quick onSuccess={() => setDone(true)} />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Закрыть</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
