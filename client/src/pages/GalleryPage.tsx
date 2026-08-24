import { useAuth } from '@/_core/hooks/useAuth';
import { GalleryGrid } from '@/components/GalleryGrid';
import { ImageUpload } from '@/components/ImageUpload';
import { CommunitySlideshow } from '@/components/CommunitySlideshow';
import { CommentSection } from '@/components/CommentSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function GalleryPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Community Gallery</h1>
          <p className="text-emerald-100">
            Explore stunning photos from our community and share your own Shimla moments
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {isAuthenticated ? (
          <Tabs defaultValue="gallery" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="upload">Upload Photo</TabsTrigger>
            </TabsList>

            <TabsContent value="gallery" className="mt-8">
              <div className="space-y-8">
                <CommunitySlideshow />
                <Card>
                  <CardHeader>
                    <CardTitle>Featured Photos</CardTitle>
                    <CardDescription>
                      Discover beautiful moments captured by our community members
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <GalleryGrid />
                  </CardContent>
                </Card>
                <CommentSection />
              </div>
            </TabsContent>

            <TabsContent value="upload" className="mt-8">
              <ImageUpload />
            </TabsContent>
          </Tabs>
        ) : (
          <div className="space-y-8">
            <CommunitySlideshow />
            <Card>
              <CardHeader>
                <CardTitle>Featured Photos</CardTitle>
                <CardDescription>
                  Discover beautiful moments captured by our community members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <GalleryGrid />
              </CardContent>
            </Card>
            <CommentSection />

            <Card className="bg-emerald-50 border-emerald-200">
              <CardHeader>
                <CardTitle className="text-emerald-900">Share Your Photos</CardTitle>
                <CardDescription className="text-emerald-700">
                  Sign in to upload your own photos to our community gallery
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-800">
                  Create an account or sign in to share your Shimla photos with our community.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
