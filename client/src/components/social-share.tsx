import { Button } from "@/components/ui/button";
import { Share2, Twitter, Linkedin, Facebook, Copy, MessageCircle, Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useState } from "react";
import { SiReddit, SiTelegram, SiWhatsapp, SiDiscord, SiSlack } from "react-icons/si";

interface SocialShareProps {
  title: string;
  description: string;
  url?: string;
}

export default function SocialShare({ title, description, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const encodedUrl = encodeURIComponent(shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      trackEvent('copy_link', 'social_share', title);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleSocialShare = (platform: string, url: string) => {
    trackEvent('social_share', 'engagement', platform);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&t=${encodedTitle}`,
    reddit: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle} ${encodedUrl}`,
    discord: `https://discord.com/channels/@me`,
    slack: `https://slack.com/intl/en-in/`
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-gray-600 hidden sm:inline">Share:</span>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('twitter', shareLinks.twitter)}
        className="btn-touch"
        aria-label="Share on Twitter"
      >
        <Twitter className="h-4 w-4" />
        <span className="sr-only">Twitter</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('linkedin', shareLinks.linkedin)}
        className="btn-touch"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="h-4 w-4" />
        <span className="sr-only">LinkedIn</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('facebook', shareLinks.facebook)}
        className="btn-touch"
        aria-label="Share on Facebook"
      >
        <Facebook className="h-4 w-4" />
        <span className="sr-only">Facebook</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('reddit', shareLinks.reddit)}
        className="btn-touch"
        aria-label="Share on Reddit"
      >
        <SiReddit className="h-4 w-4" />
        <span className="sr-only">Reddit</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('telegram', shareLinks.telegram)}
        className="btn-touch"
        aria-label="Share on Telegram"
      >
        <SiTelegram className="h-4 w-4" />
        <span className="sr-only">Telegram</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleSocialShare('whatsapp', shareLinks.whatsapp)}
        className="btn-touch"
        aria-label="Share on WhatsApp"
      >
        <SiWhatsapp className="h-4 w-4" />
        <span className="sr-only">WhatsApp</span>
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleCopyLink}
        className="btn-touch"
        aria-label="Copy link"
      >
        {copied ? (
          <span className="text-xs">Copied!</span>
        ) : (
          <Copy className="h-4 w-4" />
        )}
        <span className="sr-only">Copy Link</span>
      </Button>
    </div>
  );
}