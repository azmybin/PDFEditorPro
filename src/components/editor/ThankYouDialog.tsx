import { useTranslation } from 'react-i18next';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Coffee, Heart, X } from 'lucide-react';

interface ThankYouDialogProps {
  open: boolean;
  onClose: () => void;
}

export const ThankYouDialog = ({ open, onClose }: ThankYouDialogProps) => {
  const { t } = useTranslation();

  const handleBuyMeCoffee = () => {
    window.open('https://buymeacoffee.com/azmybin', '_blank');
  };

  const handleClosePage = () => {
    onClose();
    // Clear the PDF from session storage
    sessionStorage.removeItem('pdfFile');
    sessionStorage.removeItem('pdfFileName');
    window.location.href = '/';
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-8 w-8 text-primary animate-pulse" />
          </div>
          <DialogTitle className="text-2xl">{t('thankYou.title')}</DialogTitle>
          <DialogDescription className="text-base mt-2">
            {t('thankYou.message')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-muted-foreground text-sm">
            {t('thankYou.supportMessage')}
          </p>

          <Button
            onClick={handleBuyMeCoffee}
            variant="outline"
            className="w-full gap-2 h-12 text-base border-amber-500/50 hover:bg-amber-500/10 hover:border-amber-500"
          >
            <Coffee className="h-5 w-5 text-amber-600" />
            {t('thankYou.buyMeCoffee')}
          </Button>

          <p className="text-muted-foreground text-xs">
            {t('thankYou.closeMessage')}
          </p>

          <Button
            onClick={handleClosePage}
            variant="ghost"
            className="w-full gap-2"
          >
            <X className="h-4 w-4" />
            {t('thankYou.closePage')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
