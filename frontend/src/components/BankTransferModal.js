import React from "react";
import { FiX, FiCopy } from "react-icons/fi";
import { BANK_INFO } from "../constants/bankInfo";
import "../styles/BankTransferModal.css";

const BankTransferModal = ({ isOpen, onClose }) => {
    const handleCopyAccountNumber = () => {
        navigator.clipboard.writeText(BANK_INFO.accountNumber);
        alert("✅ Số tài khoản đã được sao chép!");
    };

    const handleCopyAccountName = () => {
        navigator.clipboard.writeText(BANK_INFO.accountName);
        alert("✅ Tên tài khoản đã được sao chép!");
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>🏦 Thông Tin Chuyển Khoản Ngân Hàng</h2>
                    <button className="close-btn" onClick={onClose}>
                        <FiX size={24} />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="bank-info-section">
                        <div className="info-item">
                            <label>🏦 Tên Ngân Hàng:</label>
                            <p className="value">{BANK_INFO.bankName}</p>
                        </div>

                        <div className="info-item">
                            <label>👤 Tên Chủ Tài Khoản:</label>
                            <div className="copy-container">
                                <p className="value">{BANK_INFO.accountName}</p>
                                <button 
                                    className="copy-btn" 
                                    onClick={handleCopyAccountName}
                                    title="Sao chép"
                                >
                                    <FiCopy size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="info-item">
                            <label>💳 Số Tài Khoản:</label>
                            <div className="copy-container">
                                <p className="value">{BANK_INFO.accountNumber}</p>
                                <button 
                                    className="copy-btn" 
                                    onClick={handleCopyAccountNumber}
                                    title="Sao chép"
                                >
                                    <FiCopy size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {BANK_INFO.qrCode && (
                        <div className="qr-section">
                            <label>📱 Mã QR:</label>
                            <img 
                                src={BANK_INFO.qrCode} 
                                alt="QR Code" 
                                className="qr-image"
                                onError={(e) => {
                                    e.target.style.display = "none";
                                }}
                            />
                        </div>
                    )}

                    <div className="instruction-section">
                        <h3>📝 Hướng Dẫn Chuyển Khoản:</h3>
                        <ol>
                            <li>Sao chép số tài khoản hoặc quét mã QR</li>
                            <li>Mở ứng dụng ngân hàng của bạn</li>
                            <li>Chọn "Chuyển tiền" → "Cùng ngân hàng" hoặc "Liên ngân hàng"</li>
                            <li>Dán thông tin tài khoản và nhập số tiền</li>
                            <li>Xác nhận và gửi chuyển khoản</li>
                            <li>Ghi rõ mã đơn hàng hoặc tên khách hàng trong nội dung transfer</li>
                        </ol>
                    </div>

                    <div className="note-section">
                        <p>⏱️ <strong>Lưu ý:</strong> Vui lòng hoàn tất chuyển khoản trong vòng 24 giờ. Đơn hàng sẽ được xác nhận sau khi chúng tôi nhận được thanh toán.</p>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BankTransferModal;
