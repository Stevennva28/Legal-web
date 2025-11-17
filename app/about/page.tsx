import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { Target, Users, BookOpen, Award } from 'lucide-react';

export const metadata = {
  title: 'Về chúng tôi',
  description: 'Tìm hiểu về LegalHub - nền tảng chia sẻ kiến thức pháp luật cho cộng đồng luật sư Việt Nam',
};

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Sứ mệnh',
      description:
        'Xây dựng cộng đồng luật sư Việt Nam mạnh mẽ thông qua việc chia sẻ kiến thức, kinh nghiệm và kết nối.',
    },
    {
      icon: Users,
      title: 'Cộng đồng',
      description:
        'Tạo môi trường giao lưu, học hỏi và phát triển cho sinh viên luật, luật sư mới và chuyên gia pháp lý.',
    },
    {
      icon: BookOpen,
      title: 'Kiến thức',
      description:
        'Cung cấp nội dung chất lượng về kỹ năng, nghiệp vụ và phát triển sự nghiệp trong lĩnh vực pháp luật.',
    },
    {
      icon: Award,
      title: 'Chất lượng',
      description:
        'Cam kết mang đến thông tin chính xác, hữu ích và được kiểm chứng bởi các chuyên gia.',
    },
  ];

  return (
    <Container className="py-12">
      <Breadcrumb items={[{ label: 'Về chúng tôi' }]} />

      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-6">
            Về LegalHub
          </h1>
          <p className="text-xl text-charcoal-700 leading-relaxed">
            Nền tảng chia sẻ kiến thức và kinh nghiệm hàng đầu dành cho cộng đồng luật sư Việt
            Nam
          </p>
        </div>

        {/* Story */}
        <section className="mb-16">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-charcoal-900 mb-6">Câu chuyện của chúng tôi</h2>
            <p className="text-charcoal-700 leading-relaxed mb-4">
              LegalHub được ra đời từ mong muốn tạo ra một không gian chung cho cộng đồng luật sư
              Việt Nam - nơi mọi người có thể học hỏi, chia sẻ và cùng nhau phát triển.
            </p>
            <p className="text-charcoal-700 leading-relaxed mb-4">
              Chúng tôi nhận thấy rằng, mặc dù có rất nhiều sinh viên luật và luật sư trẻ tài năng,
              nhưng nguồn tài nguyên về kỹ năng thực hành, kinh nghiệm nghề nghiệp và định hướng sự
              nghiệp còn rất hạn chế và rải rác.
            </p>
            <p className="text-charcoal-700 leading-relaxed">
              LegalHub ra đời với sứ mệnh kết nối các thế hệ luật sư, từ sinh viên mới vào nghề đến
              các chuyên gia dày dặn kinh nghiệm, tạo nên một cộng đồng học tập và phát triển bền
              vững.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-charcoal-900 mb-8 text-center">
            Giá trị cốt lõi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="card p-6">
                  <div className="w-12 h-12 bg-teal-900 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-charcoal-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-charcoal-700">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-whisper rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-charcoal-900 mb-4">
            Cùng nhau xây dựng cộng đồng
          </h2>
          <p className="text-lg text-charcoal-700 mb-8">
            Tham gia cùng chúng tôi để chia sẻ kiến thức và phát triển sự nghiệp pháp lý
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/blog" size="lg">
              Đọc bài viết
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Liên hệ với chúng tôi
            </Button>
          </div>
        </section>
      </div>
    </Container>
  );
}
