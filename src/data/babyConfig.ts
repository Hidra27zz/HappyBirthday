/**
 * ============================================================================
 * CẤU HÌNH TRUNG TÂM CỦA WEBSITE BÉ BẢO UYÊN (BÁNH BAO)
 * Ảnh được đọc tự động từ thư mục /pic ở gốc dự án theo tên file:
 *   moisinh.jpg            -> Mới sinh
 *   1month-1.jpg, 2month.jpg ... 11month.jpg -> Tháng 1 ... Tháng 11
 *   noel.jpg, noel-2.jpg   -> Giáng sinh 2026 (Tháng 12)
 * Muốn thêm ảnh: chỉ cần đặt tên theo đúng kiểu trên rồi bỏ vào /pic.
 * ============================================================================
 */
export const BABY_CONFIG = {
  fullName: 'Bảo Uyên',
  nickname: 'Bánh Bao',
  heroTagline: 'Mừng chiếc Bánh Bao nhỏ của cả nhà tròn một năm tuổi',
  heroDescription:
    'Ba trăm sáu mươi lăm ngày đầu tiên với biết bao tiếng cười trong veo, những cái nắm tay xíu xiu và đôi má phúng phính thương ơi là thương.',

  /** Tên file ảnh dùng làm ảnh lớn đầu trang (nằm trong /pic) */
  heroPhotoFile: '11month.jpg',
  /** Căn vị trí ảnh đầu trang để khuôn mặt bé nằm giữa khung */
  heroPhotoPosition: '50% 45%',

  party: {
    isoDateTime: '2027-01-01T11:00:00+07:00',
    timeText: '11:00 Trưa',
    dayOfWeek: 'Thứ Sáu',
    dateText: '01 . 01 . 2027',
    lunarNote: 'Ngày đầu năm mới Dương lịch 2027',
    venueName: 'Tại nhà (Tư gia Gia đình Bé Bánh Bao)',
    venueAddress: 'Hẻm 21, Đường 680, Ấp Bình Thượng, Xã Thái Mỹ, TP. Hồ Chí Minh',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=H%E1%BA%BBm+21+%C4%90%C6%B0%E1%BB%9Dng+680+%E1%BA%A4p+B%C3%ACnh+Th%C6%B0%E1%BB%A3ng+X%C3%A3+Th%C3%A1i+M%E1%BB%B9+Th%C3%A0nh+ph%E1%BB%91+H%E1%BB%93+Ch%C3%AD+Minh',
    hostNote:
      'Sự hiện diện và lời chúc tốt đẹp của Quý khách là món quà đầu đời ấm áp nhất dành cho bé Bánh Bao và gia đình.',
  },
};

/** Khóa nhóm ảnh: 0 = mới sinh, 1..12 = tháng, 'totnghiep' = Lễ tốt nghiệp, 'noel' = Giáng sinh */
export type PhotoGroupKey = number | 'totnghiep' | 'noel';

export interface MilestoneConfig {
  key: number;
  badge: string;
  title: string;
  subtitle: string;
  story: string;
}

/** Hành trình từ lúc mới sinh đến Giáng sinh – tròn 1 tuổi (ảnh tự gắn theo tên file) */
export const MILESTONES: MilestoneConfig[] = [
  {
    key: 0,
    badge: 'Mới sinh',
    title: 'Chiếc Bánh Bao vừa ra lò',
    subtitle: 'Chào đời tại BV Xuyên Á • Nụ cười mơ đầu tiên',
    story:
      'Những ngày đầu tiên đến với thế giới tại Bệnh viện Xuyên Á, con mặc bộ đồ hồng đội mũ hồng nhỏ xíu, lúc thì nhoẻn miệng cười mơ, lúc lại bĩu môi chúm chím, rồi cuộn tròn ngủ ngoan trong chiếc chăn voi con màu kem.',
  },
  {
    key: 1,
    badge: 'Tháng 1',
    title: 'Mừng đầy tháng Bảo Uyên',
    subtitle: 'Váy đỏ cài hoa • Happy Full Month Bánh Bao',
    story:
      'Tròn một tháng, con diện váy đỏ nổi bật, cài băng đô hoa đỏ rực, nằm ngủ say sưa giữa bao lì xì và vòng vàng yêu thương. Có lúc mở mắt nhìn ống kính trong chiếc váy đỏ cổ ren trắng, đôi má đã bắt đầu tròn trịa.',
  },
  {
    key: 2,
    badge: 'Tháng 2',
    title: 'Chăm chú ngắm thẻ và nằm ghế rung',
    subtitle: 'Áo body "MOM" • Ghế rung đỏ cùng đôi má phính',
    story:
      'Mặc chiếc bodysuit trắng in chữ "MOM" hồng xinh, con nằm ngắm những tấm thẻ đen trắng và há miệng hóng chuyện. Khi nằm ghế rung, tay đeo vòng vàng, chân đeo lắc hạt gỗ, đôi má bánh bao đã phúng phính rõ rệt.',
  },
  {
    key: 3,
    badge: 'Tháng 3',
    title: 'Nụ cười toe toét và ánh mắt trong veo',
    subtitle: 'Khoe nướu hồng • Áo trái thơm vàng đáng yêu',
    story:
      'Tháng thứ ba là tháng của những nụ cười giòn tan khoe nướu hồng. Có lúc con nằm ngoan trong chiếc áo họa tiết trái thơm vàng trên gối hình gấu, ngước đôi mắt đen láy tròn xoe nhìn mọi thứ xung quanh.',
  },
  {
    key: 4,
    badge: 'Tháng 4',
    title: 'Nằm võng với vẻ mặt cực nghiêm túc',
    subtitle: 'Tay đeo vòng hạt gỗ • Nhìn thẳng ống kính',
    story:
      'Nằm gọn trong vòng tay mẹ đung đưa trên chiếc võng quen thuộc, hai tay đeo vòng hạt gỗ và vòng vàng xinh xắn, con giữ gương mặt nghiêm nghị không chớp mắt khiến cả nhà phì cười.',
  },
  {
    key: 5,
    badge: 'Tháng 5',
    title: 'Muôn kiểu biểu cảm tháng thứ năm',
    subtitle: 'Tập ngẩng đầu • Gối nơ xanh • Xem hoạt hình cầu vồng',
    story:
      'Tháng này con lưu lại đủ mọi khoảnh khắc đáng yêu: chống tay ngẩng cao đầu trên thảm đường đua, nằm võng gối chiếc gối hình nơ xanh bị nựng má phính, rồi mặc váy da báo nằm nghiêng chăm chú xem hoạt hình cầu vồng.',
  },
  {
    key: 6,
    badge: 'Tháng 6',
    title: 'Nửa năm ngọt ngào cùng chiếc xe xanh',
    subtitle: 'Váy hoa nhí rực rỡ • Nụ cười mỉm thật hiền',
    story:
      'Tròn sáu tháng tuổi, con mặc chiếc váy hoa nhí nhiều màu, hai tay nắm chặt chiếc xe đồ chơi màu xanh lá và nhoẻn miệng cười hiền khô, báo hiệu chặng đường nửa năm đầu thật bình an.',
  },
  {
    key: 7,
    badge: 'Tháng 7',
    title: 'Áo dài hồng đi dạo phố vui hết cỡ',
    subtitle: 'Nơ chấm bi hồng • Cười tít mắt ở Miniso',
    story:
      'Diện áo dài hồng thêu hoa cùng chiếc băng đô nơ chấm bi nổi bật, con được mẹ bế đi chơi và chụp hình cạnh mô hình khổng lồ. Tấm nào con cũng cười tươi rói, hào hứng ngắm nhìn phố xá.',
  },
  {
    key: 8,
    badge: 'Tháng 8',
    title: 'Tóc dựng dễ thương và đôi bông tai nhỏ',
    subtitle: 'Áo dây hình thỏ • Ánh mắt tròn xoe tò mò',
    story:
      'Tám tháng tuổi, mái tóc tơ dựng đứng đáng yêu cùng đôi bông tai vàng nhỏ xíu làm gương mặt con càng thêm lanh lợi. Đôi mắt đen láy nhìn chăm chú vào máy ảnh như đang hỏi "chụp hình con nữa hả?".',
  },
  {
    key: 9,
    badge: 'Tháng 9',
    title: 'Quý cô váy voan hồng trên ghế ăn dặm',
    subtitle: 'Ngồi vững vàng • Hai tay vịn bàn ra dáng',
    story:
      'Khoác lên mình chiếc váy voan hồng xếp tầng bồng bềnh, con ngồi ngay ngắn trong ghế ăn dặm trắng, hai bàn tay mũm mĩm vịn chắc thành ghế với dáng vẻ chững chạc như một quý cô nhỏ.',
  },
  {
    key: 10,
    badge: 'Tháng 10',
    title: 'Tiểu Mỡ Mỡ ngồi vững tự chơi ngoan',
    subtitle: 'Váy caro hồng trắng • Say sưa nghịch chiếc lược nhỏ',
    story:
      'Mười tháng tuổi, "Tiểu Mỡ Mỡ" đã ngồi chơi vững vàng trên giường. Diện váy caro hồng trắng mát mẻ, con lúc thì cầm chiếc vòng bạc ngước nhìn xung quanh, lúc lại cúi đầu chăm chú hai tay nghiên cứu chiếc lược màu kem — thêm cả khoảnh khắc diện yukata hoa anh đào siêu cưng.',
  },
  {
    key: 11,
    badge: 'Tháng 11',
    title: 'Chập chững bước đi và dự lễ tốt nghiệp',
    subtitle: 'Váy voan cầu vồng • Khoe răng sữa trong ngày vui',
    story:
      'Tháng mười một ngập tràn kỷ niệm: diện váy voan hồng viền cầu vồng cài nơ xinh, con nắm tay mẹ chập chững bước trên con đường lá vàng, rồi dự lễ tốt nghiệp đại học cười tít mắt khoe hai chiếc răng sữa xíu xiu. Về nhà lại hóa cô tiên váy đỏ với hai búi tóc xoăn.',
  },
  {
    key: 12,
    badge: 'Noel • Tháng 12',
    title: 'Giáng sinh đầu đời ấm áp bên ba mẹ',
    subtitle: 'Cưỡi vai ba đi chơi • Đêm Noel lung linh ánh đèn',
    story:
      'Đón mùa Giáng sinh đầu tiên trọn vẹn yêu thương: con mang giày len đỏ ngồi cưỡi trên vai ba đi chơi cười rạng rỡ, rồi cùng ba mẹ chụp hình trước hang đá nhà thờ sáng rực. Chơi thấm mệt, công chúa nhỏ ngủ say trong vòng tay ba được quạt mát dịu dàng.',
  },
];

/** Chú thích riêng cho từng tấm ảnh, viết sát với đúng khoảnh khắc trong hình */
export const PHOTO_CAPTIONS: Record<string, string> = {
  'moisinh.jpg': 'Đội mũ trắng nhỏ xíu, ngủ ngon lành trong chăn voi con màu kem',
  'moisinh-1.jpg': 'Mới chào đời tại BV Xuyên Á, mặc áo hồng đội mũ hồng nhoẻn miệng cười mơ',
  'moisinh-2.jpeg': 'Cận cảnh chiếc Bánh Bao mới sinh bĩu môi chúm chím siêu đáng yêu',
  '1month-1.jpg': 'Lễ đầy tháng váy đỏ cài hoa, ngủ say giữa bao lì xì và bảng chữ Happy Full Month',
  '1month-2.jpg': 'Váy đỏ cổ ren trắng, mang bao tay và vòng vàng ngày đầy tháng',
  '2month.jpg': 'Áo body "MOM" hồng, miệng há tròn ngắm mấy tấm thẻ đen trắng',
  '2month1.jpg': 'Nằm ghế rung đỏ, đeo vòng vàng và lắc chân hạt gỗ với đôi má phúng phính',
  '3month.jpg': 'Cười toe toét khoe nướu hồng, hai má bánh bao căng tròn',
  '3month1.jpg': 'Mặc áo trái thơm vàng trên gối gấu, ngước đôi mắt đen láy tròn xoe',
  '4month.jpg': 'Nằm võng trong lòng mẹ, tay đeo vòng hạt gỗ với vẻ mặt cực nghiêm túc',
  '5month-1.jpg': 'Nằm sấp trên thảm đường đua, chống tay ngẩng cao đầu nhìn máy ảnh',
  '5month-2.jpg': 'Nằm võng gối chiếc gối hình nơ xanh pastel, mặt nghiêm nghị như chủ tịch nhỏ',
  '5month-3.jpg': 'Cận cảnh đôi má bánh bao phúng phính bị nựng nhẹ, mắt tròn xoe',
  '5month-4.jpg': 'Diện váy da báo nằm nghiêng trên khăn thỏ, chăm chú xem hoạt hình cầu vồng',
  '5month-5.jpg': 'Bộ đồ xanh họa tiết dâu tây, chống tay ngoái đầu nhìn ống kính đầy ngơ ngác',
  '6month.jpg': 'Váy hoa nhí rực rỡ, tay nắm chặt chiếc xe đồ chơi xanh và cười thật hiền',
  '7month-1.jpg': 'Áo dài hồng thêu hoa, băng đô nơ chấm bi đi chơi Miniso cùng mẹ',
  '7month-2.jpg': 'Cười tít mắt mở miệng lớn đầy phấn khích bên mô hình khổng lồ',
  '7month-3.jpg': 'Nghiêng đầu cười tinh nghịch trong chiếc áo dài hồng duyên dáng',
  '8month-1.jpg': 'Áo hai dây hình thỏ, mái tóc tơ dựng đứng và đôi bông tai vàng nhỏ xinh',
  '8month-2.jpg': 'Ánh mắt đen láy tò mò nhìn thẳng ống kính, hai má tròn trịa',
  '9month.jpg': 'Váy voan hồng xếp tầng, ngồi ngay ngắn vịn bàn ghế ăn dặm ra dáng quý cô',
  '10month-1.jpg': 'Váy caro hồng trắng ngồi vững vàng trên giường, ánh mắt tò mò nhìn quanh',
  '10month-2.jpg': 'Góc nghiêng "Tiểu Mỡ Mỡ" váy caro hồng, tay cầm chiếc vòng bạc nhỏ',
  '10month-3.jpg': 'Mái tóc dựng hai bên, chăm chú hai tay nghiên cứu chiếc lược màu kem',
  '10month-4.jpg': 'Thử diện áo yukata hoa anh đào, má phúng phính cực đáng yêu',
  '11month.jpg': 'Váy voan hồng cài nơ, nắm tay mẹ chập chững bước trên con đường lá vàng',
  '11month-1.jpg': 'Váy voan đỏ đô bồng bềnh cùng băng đô hoa có hai búi tóc xoăn như cô tiên nhỏ',
  'totnghiep1.jpg': 'Diện váy voan cầu vồng đi dự lễ tốt nghiệp Đại học Công nghệ Thông tin trên thảm đỏ',
  'totnghiep2.jpg': 'Cận cảnh Bảo Uyên cười tít mắt khoe hai chiếc răng sữa nhỏ xíu trong lễ tốt nghiệp',
  'noel.jpg': 'Mẹ bế Bảo Uyên mặc yếm tweed hồng trước hang đá giáo xứ lung linh đêm Giáng sinh',
  'noel-2.jpg': 'Mặc yếm tweed hồng, mắt tròn xoe ngắm cây thông Noel rực rỡ ánh đèn',
  'noel-3.jpg': 'Mang giày len đỏ nơ xinh, ngồi cưỡi trên vai ba đi chơi cười rạng rỡ',
  'noel-4.jpg': 'Cả gia đình ba, mẹ và bé Bảo Uyên chụp ảnh kỷ niệm đêm Giáng sinh trước hang đá',
  'noel-5.jpg': 'Đi chơi đêm Noel thấm mệt, bé ngủ say trong vòng tay ba được quạt mát dịu dàng',
};
