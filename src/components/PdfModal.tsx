import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { CheckIcon, CloseIcon, DownloadIcon, BillIcon } from './Icons';

export function PdfModal() {
  const { pdfPayload, closePdf, firm, financialYear } = useApp();
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setDownloaded(false);
  }, [pdfPayload]);

  if (!pdfPayload) return null;

  return (
    <Modal
      visible={!!pdfPayload}
      transparent
      animationType="fade"
      onRequestClose={closePdf}
    >
      <Pressable style={styles.backdrop} onPress={closePdf}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <BillIcon size={20} color={Colors.teal} />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.title}>{pdfPayload.title}</Text>
              <Text style={styles.fileName}>{pdfPayload.fileName}</Text>
            </View>
            <TouchableOpacity onPress={closePdf} hitSlop={10}>
              <CloseIcon size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.paper}>
            <Text style={styles.paperFirm}>{firm.toUpperCase()} · FY {financialYear}</Text>
            <Text style={styles.paperSub}>{pdfPayload.subtitle}</Text>
            <View style={styles.paperDivider} />
            {pdfPayload.lines.map((line, idx) => (
              <View key={idx} style={styles.paperRow}>
                <Text style={styles.paperLabel}>{line.label}</Text>
                <Text style={styles.paperVal}>{line.value}</Text>
              </View>
            ))}
            {pdfPayload.totalLabel && pdfPayload.totalValue ? (
              <>
                <View style={styles.paperDivider} />
                <View style={styles.paperRow}>
                  <Text style={styles.paperTotalLabel}>{pdfPayload.totalLabel}</Text>
                  <Text style={styles.paperTotalVal}>{pdfPayload.totalValue}</Text>
                </View>
              </>
            ) : null}
          </View>

          {downloaded ? (
            <View style={styles.doneBanner}>
              <CheckIcon size={18} color={Colors.green} />
              <Text style={styles.doneText}>
                Saved to device (demo preview)
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.cta}
              activeOpacity={0.85}
              onPress={() => setDownloaded(true)}
            >
              <DownloadIcon size={18} color={Colors.white} strokeWidth={2.2} />
              <Text style={styles.ctaText}>Save PDF to device</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.closeBtn} onPress={closePdf}>
            <Text style={styles.closeBtnText}>Close</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(17,24,34,0.48)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  sheet: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xxl,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  fileName: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
  paper: {
    backgroundColor: Colors.canvas,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 16,
  },
  paperFirm: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: Colors.teal,
  },
  paperSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  paperDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 10,
  },
  paperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  paperLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
    paddingRight: 8,
  },
  paperVal: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  paperTotalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  paperTotalVal: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.navy,
  },
  cta: {
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: Colors.teal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
  },
  doneBanner: {
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: Colors.greenSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneText: {
    color: Colors.green,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
  closeBtn: {
    marginTop: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
