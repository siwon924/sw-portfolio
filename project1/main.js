const faqItems = document.querySelectorAll('.faq-item');
const reserveForm = document.querySelector('.reserve-form');

faqItems.forEach((item) => {
  const trigger = item.querySelector('.faq-trigger');
  const panel = item.querySelector('.faq-panel');

  trigger.addEventListener('click', () => {
    
    // 현재 클릭한 것 외의 이미 열려 있는 다른 FAQ가 있다면 닫아주기
    faqItems.forEach((otherItem) => {
      if (otherItem !== item && otherItem.classList.contains('active')) {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-panel').style.maxHeight = null;
      }
    });

    const isActive = item.classList.contains('active');

    if (isActive) {
      // 이미 열려있다면? 닫기
      item.classList.remove('active');
      panel.style.maxHeight = null;
    } else {
      // 닫혀있다면? 열기
      item.classList.add('active');
      
      // 부드러운 애니메이션 추가
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

if (reserveForm) {
  reserveForm.addEventListener('submit', function (e) {
    e.preventDefault(); // 브라우저의 새로고침 강제 정지

    // 사용자가 입력한 값들을 가져오기
    const nameInput = document.getElementById('userName').value.trim();
    const phoneInput = document.getElementById('userPhone').value.trim();
    const dateInput = document.getElementById('reserveDate').value;
    const agreeCheck = document.getElementById('privacyAgree').checked;

    // 1차 방어선: 연락처 포맷 체크 (정규표현식 활용)
    // 숫자만 10자리 ~ 11자리인지 검사하는 규칙
    const phoneRegex = /^01([0|1|6|7|8|9])([0-9]{3,4})([0-9]{4})$/;

    if (!phoneRegex.test(phoneInput)) {
      alert('올바른 연락처 형식이 아닙니다. 숫자만 정확히 입력해 주세요. (예: 01012345678)');
      document.getElementById('userPhone').focus(); // 잘못 입력한 칸으로 커서 이동
      return;
    }

    // 2차 방어선: 약관 동의 체크 여부 확인
    if (!agreeCheck) {
      alert('개인정보 수집 및 이용에 동의해 주셔야 예약이 가능합니다.');
      return;
    }

    // todo
    // 백엔드 연동 위치

    // 테스트
    console.log("--- 🔥 예약 데이터 접수 완료 ---");
    console.log("성함:", nameInput);
    console.log("연락처:", phoneInput);
    console.log("방문일:", dateInput);

    // 최종 예약 완료 안내
    alert(`🎉 예약 신청이 완료되었습니다!\n\n■ 성함: ${nameInput}\n■ 방문 희망일: ${dateInput}\n\n담당 직원이 배정되어 신속하게 안내 전화를 드릴 예정입니다. 감사합니다.`);

    reserveForm.reset();
  });
}